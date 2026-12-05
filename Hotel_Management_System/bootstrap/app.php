<?php

use App\Http\Middleware\EnsureAdmin;
use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;

$app = Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: '*');

        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        $middleware->alias([
            'admin' => EnsureAdmin::class,
        ]);

        $middleware->web(append: [
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->report(function (Throwable $e): ?bool {
            $isVercel = ($_ENV['VERCEL'] ?? $_SERVER['VERCEL'] ?? getenv('VERCEL')) !== false
                && ($_ENV['VERCEL'] ?? $_SERVER['VERCEL'] ?? getenv('VERCEL')) !== '';

            if ($isVercel) {
                $prev = $e->getPrevious();
                error_log(sprintf(
                    '[VercelException] %s: %s (%s:%d)%s',
                    $e::class,
                    $e->getMessage(),
                    $e->getFile(),
                    $e->getLine(),
                    $prev ? ' | Prev: '.$prev::class.': '.$prev->getMessage() : ''
                ));

                return false;
            }

            return null;
        });
    })->create();

// Vercel serverless functions have a read-only filesystem except /tmp.
if (($_ENV['VERCEL'] ?? $_SERVER['VERCEL'] ?? getenv('VERCEL')) !== false && ($_ENV['VERCEL'] ?? $_SERVER['VERCEL'] ?? getenv('VERCEL')) !== '') {
    $storagePath = '/tmp/storage';
    foreach ([
        "{$storagePath}/framework/cache/data",
        "{$storagePath}/framework/sessions",
        "{$storagePath}/framework/views",
        "{$storagePath}/logs",
    ] as $directory) {
        if (! is_dir($directory)) {
            @mkdir($directory, 0755, true);
        }
    }
    $app->useStoragePath($storagePath);
}

return $app;
