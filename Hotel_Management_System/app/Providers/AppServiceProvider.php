<?php

namespace App\Providers;

use App\Database\NeonPostgresConnector;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind('db.connector.pgsql', NeonPostgresConnector::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        if ($this->shouldForceHttps()) {
            URL::forceScheme('https');
        }

        $this->configureDefaults();
    }

    /**
     * Determine whether generated URLs should force the HTTPS scheme.
     */
    protected function shouldForceHttps(): bool
    {
        $configured = config('app.force_https');
        if ($configured !== null && $configured !== '') {
            return filter_var($configured, FILTER_VALIDATE_BOOLEAN);
        }

        $vercel = $_ENV['VERCEL'] ?? $_SERVER['VERCEL'] ?? getenv('VERCEL');
        $isVercel = $vercel !== false && $vercel !== '';

        return app()->isProduction()
            && ($isVercel || str_starts_with((string) config('app.url'), 'https://'));
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
