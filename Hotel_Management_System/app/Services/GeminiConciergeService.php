<?php

namespace App\Services;

use App\Models\AiConversation;
use App\Models\Room;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class GeminiConciergeService
{
    /**
     * @return array{reply: string, metadata: array<string, mixed>}
     */
    public function reply(AiConversation $conversation, string $userMessage): array
    {
        $apiKey = config('services.gemini.api_key');
        $model = config('services.gemini.model', 'gemini-3.5-flash-lite');

        $availableRooms = Room::query()
            ->available()
            ->orderByDesc('is_featured')
            ->orderBy('destination')
            ->orderBy('price_per_night')
            ->get([
                'id',
                'room_number',
                'room_name',
                'room_type',
                'room_category',
                'destination',
                'price_per_night',
                'max_adults',
                'max_children',
                'size_sqm',
                'amenities',
                'image_path',
                'images',
            ]);

        if (empty($apiKey)) {
            return $this->fallbackResponse(
                'The AI Concierge is not configured yet (missing GEMINI_API_KEY). Please add your Gemini API key in .env, or browse our available suites directly.',
                $availableRooms->take(2)->pluck('id')->all(),
                $availableRooms
            );
        }

        $inventoryContext = $availableRooms->map(fn (Room $r) => [
            'id' => $r->id,
            'room_number' => $r->room_number,
            'room_name' => $r->room_name,
            'room_type' => $r->room_type,
            'category' => $r->room_category,
            'destination' => $r->destination,
            'price_per_night' => (float) $r->price_per_night,
            'max_adults' => $r->max_adults,
            'max_children' => $r->max_children,
            'size_sqm' => $r->size_sqm,
            'amenities' => $r->amenities_list,
        ])->values()->toJson();

        $systemPrompt = <<<PROMPT
You are the 24/7 AI Concierge for GrandStay Hotels & Resorts in Cambodia.
Be warm, concise, helpful, and accurate. Only recommend rooms that exist in the live inventory below.

Included Resort Perks (for all guests):
- Mekong View Pool, Gym, Steam & Sauna, Golf access, Spa & Massage, and Laundry services.
- Standard check-in from 2:00 PM, check-out until 12:00 PM.
- Payment methods accepted: ABA KHQR, Credit Card, Wing Pay, and Cash at Hotel.

Live Available Rooms & Suites Inventory (JSON):
{$inventoryContext}

You MUST respond with valid JSON matching this exact schema:
{
  "reply": "Your helpful, conversational response to the guest.",
  "recommended_room_ids": [1, 2],
  "suggested_prompts": ["Short follow-up question 1", "Short follow-up question 2"]
}
- Keep "recommended_room_ids" to 0-3 matching room IDs from the inventory above (empty array if none are relevant).
- Keep "suggested_prompts" to 2-3 short, natural follow-up questions.
PROMPT;

        $history = $conversation->messages()
            ->latest('id')
            ->take(10)
            ->get()
            ->reverse()
            ->values();

        $contents = [];
        foreach ($history as $msg) {
            if ($msg->sender === 'system') {
                continue;
            }
            $contents[] = [
                'role' => $msg->sender === 'assistant' ? 'model' : 'user',
                'parts' => [['text' => $msg->message]],
            ];
        }

        if (empty($contents) || end($contents)['parts'][0]['text'] !== $userMessage) {
            $contents[] = [
                'role' => 'user',
                'parts' => [['text' => $userMessage]],
            ];
        }

        try {
            $endpoint = "https://generativelanguage.googleapis.com/v1beta/models/{$model}:generateContent?key={$apiKey}";

            $http = Http::timeout(25);
            if (app()->environment('local') && empty(ini_get('curl.cainfo')) && empty(ini_get('openssl.cafile'))) {
                $http = $http->withoutVerifying();
            }

            $response = $http->post($endpoint, [
                'systemInstruction' => [
                    'parts' => [['text' => $systemPrompt]],
                ],
                'contents' => $contents,
                'generationConfig' => [
                    'responseMimeType' => 'application/json',
                    'temperature' => 0.6,
                ],
            ]);

            if (! $response->successful()) {
                Log::warning('Gemini API error', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);

                return $this->fallbackResponse(
                    'I had trouble reaching our AI service right now. Please try again in a moment, or explore our available suites below.',
                    [],
                    $availableRooms
                );
            }

            $rawText = data_get($response->json(), 'candidates.0.content.parts.0.text', '');
            $parsed = json_decode($rawText, true);

            if (! is_array($parsed) || empty($parsed['reply'])) {
                return $this->fallbackResponse(
                    is_string($rawText) && $rawText !== '' ? $rawText : 'How can I help you plan your stay at GrandStay?',
                    [],
                    $availableRooms
                );
            }

            $rawIds = $parsed['recommended_room_ids'] ?? [];
            $roomIds = collect(is_array($rawIds) ? $rawIds : [])
                ->filter(fn ($id) => is_numeric($id))
                ->map(fn ($id) => (int) $id)
                ->take(3)
                ->all();

            $recommendedRooms = $availableRooms
                ->whereIn('id', $roomIds)
                ->values()
                ->map(fn (Room $r) => $this->formatRoom($r))
                ->all();

            $rawPrompts = $parsed['suggested_prompts'] ?? [];
            $suggestedPrompts = collect(is_array($rawPrompts) ? $rawPrompts : [])
                ->filter(fn ($p) => is_string($p) && trim($p) !== '')
                ->take(3)
                ->values()
                ->all();

            return [
                'reply' => (string) $parsed['reply'],
                'metadata' => [
                    'rooms' => $recommendedRooms,
                    'suggested_prompts' => $suggestedPrompts,
                ],
            ];
        } catch (\Throwable $e) {
            Log::error('GeminiConciergeService exception', ['error' => $e->getMessage()]);

            return $this->fallbackResponse(
                'I encountered a temporary connection issue. Please try again shortly.',
                [],
                $availableRooms
            );
        }
    }

    /**
     * @param  array<int, int>  $roomIds
     * @param  Collection<int, Room>  $availableRooms
     * @return array{reply: string, metadata: array<string, mixed>}
     */
    private function fallbackResponse(string $message, array $roomIds, Collection $availableRooms): array
    {
        $rooms = $availableRooms
            ->whereIn('id', $roomIds)
            ->values()
            ->map(fn (Room $r) => $this->formatRoom($r))
            ->all();

        return [
            'reply' => $message,
            'metadata' => [
                'rooms' => $rooms,
                'suggested_prompts' => [
                    'Show me suites in Siem Reap',
                    'What amenities are included?',
                ],
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function formatRoom(Room $room): array
    {
        return [
            'id' => $room->id,
            'room_number' => $room->room_number,
            'room_name' => $room->room_name,
            'room_type' => $room->room_type,
            'destination' => $room->destination,
            'price_per_night' => (float) $room->price_per_night,
            'size_sqm' => $room->size_sqm,
            'image_path' => $room->image_path ?? ($room->images[0] ?? null),
        ];
    }
}
