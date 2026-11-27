<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdmin
{
    /**
     * Restrict access to authenticated Admin users.
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->user()?->role !== 'Admin') {
            abort(403, 'Administrator access required.');
        }

        return $next($request);
    }
}
