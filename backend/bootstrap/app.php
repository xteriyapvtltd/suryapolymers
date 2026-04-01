<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        
        // 1. Disable CSRF protection for API routes
        // This allows external requests (like from Vite/React) to POST data without a CSRF token.
        $middleware->validateCsrfTokens(except: [
            'api/*' 
        ]);

        // 2. Explicitly append the HandleCors middleware
        // This ensures the backend sends the correct 'Access-Control-Allow-Origin' headers.
        $middleware->append(\Illuminate\Http\Middleware\HandleCors::class);

    })
    ->withExceptions(function (Exceptions $exceptions) {
        // Handle exceptions here
    })->create();