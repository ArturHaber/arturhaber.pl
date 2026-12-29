<?php

declare(strict_types=1);

namespace App\Http;

final class JsonResponse
{
    private const CACHE_CONTROL = 'public, s-maxage=3600, stale-while-revalidate=86400';

    public static function success(mixed $data): never
    {
        self::send(200, ['data' => $data], self::CACHE_CONTROL);
    }

    public static function created(mixed $data): never
    {
        self::send(200, ['data' => $data], 'no-store');
    }

    public static function error(int $status, string $title, string $detail, array $violations = []): never
    {
        self::send($status, ['error' => [
            'status' => $status,
            'title' => $title,
            'detail' => $detail,
            'violations' => $violations,
        ]], 'no-store');
    }

    private static function send(int $status, array $body, string $cacheControl): never
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: ' . $cacheControl);
        header('X-Content-Type-Options: nosniff');
        header('X-Robots-Tag: noindex, nofollow');

        echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
        exit;
    }
}
