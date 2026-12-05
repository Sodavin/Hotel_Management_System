<?php

namespace App\Http\Controllers\Hotel;

use App\Http\Controllers\Controller;
use App\Models\AiConversation;
use App\Models\AiMessage;
use App\Services\GeminiConciergeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ConciergeController extends Controller
{
    public function index(Request $request): Response
    {
        $conversation = $this->resolveConversation($request);

        $messages = $conversation->messages()
            ->orderBy('id')
            ->get()
            ->map(fn (AiMessage $m) => $this->formatMessage($m));

        return Inertia::render('concierge/index', [
            'conversationId' => $conversation->id,
            'messages' => $messages,
            'quickPrompts' => $this->quickPrompts(),
        ]);
    }

    public function history(Request $request): JsonResponse
    {
        $conversation = $this->resolveConversation($request);

        $messages = $conversation->messages()
            ->orderBy('id')
            ->get()
            ->map(fn (AiMessage $m) => $this->formatMessage($m));

        return response()->json([
            'conversationId' => $conversation->id,
            'messages' => $messages,
            'quickPrompts' => $this->quickPrompts(),
        ]);
    }

    /**
     * @return list<string>
     */
    private function quickPrompts(): array
    {
        return [
            'Best suite for a couple in Siem Reap',
            'Available rooms in Phnom Penh under $250',
            'What pool, spa & wellness perks are included?',
            'Family-friendly stays with space for 4+ guests',
        ];
    }

    public function send(Request $request, GeminiConciergeService $gemini): JsonResponse
    {
        $validated = $request->validate([
            'message' => ['required', 'string', 'max:1000'],
            'conversation_id' => ['nullable', 'integer'],
        ]);

        $conversation = $this->resolveConversation($request, $validated['conversation_id'] ?? null);

        $userMessage = $conversation->messages()->create([
            'sender' => 'user',
            'message' => trim($validated['message']),
        ]);

        if (! $conversation->title) {
            $conversation->update([
                'title' => Str::limit(trim($validated['message']), 60),
            ]);
        }

        $aiResult = $gemini->reply($conversation, $userMessage->message);

        $assistantMessage = $conversation->messages()->create([
            'sender' => 'assistant',
            'message' => $aiResult['reply'],
            'metadata' => $aiResult['metadata'],
        ]);

        return response()->json([
            'conversationId' => $conversation->id,
            'userMessage' => $this->formatMessage($userMessage),
            'assistantMessage' => $this->formatMessage($assistantMessage),
        ]);
    }

    public function reset(Request $request): JsonResponse
    {
        $sessionId = $request->session()->getId();

        $conversation = AiConversation::create([
            'session_id' => $sessionId,
            'user_id' => $request->user()?->id,
        ]);

        $request->session()->put('concierge_conversation_id', $conversation->id);

        return response()->json([
            'conversationId' => $conversation->id,
            'messages' => [],
        ]);
    }

    private function resolveConversation(Request $request, ?int $requestedId = null): AiConversation
    {
        $sessionId = $request->session()->getId();
        $userId = $request->user()?->id;
        $targetId = $requestedId ?? $request->session()->get('concierge_conversation_id');

        if ($targetId) {
            $existing = AiConversation::query()
                ->where('id', $targetId)
                ->where(function ($q) use ($sessionId, $userId) {
                    $q->where('session_id', $sessionId);
                    if ($userId) {
                        $q->orWhere('user_id', $userId);
                    }
                })
                ->first();

            if ($existing) {
                $request->session()->put('concierge_conversation_id', $existing->id);

                return $existing;
            }
        }

        $conversation = AiConversation::create([
            'session_id' => $sessionId,
            'user_id' => $userId,
        ]);

        $request->session()->put('concierge_conversation_id', $conversation->id);

        return $conversation;
    }

    /**
     * @return array<string, mixed>
     */
    private function formatMessage(AiMessage $message): array
    {
        return [
            'id' => $message->id,
            'sender' => $message->sender,
            'message' => $message->message,
            'metadata' => $message->metadata ?? [],
            'created_at' => $message->created_at?->format('H:i'),
        ];
    }
}
