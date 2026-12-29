<?php

declare(strict_types=1);

namespace App;

final class Locale
{
    public const DEFAULT = 'pl';
    public const SUPPORTED = ['pl', 'en'];

    public static function isSupported(mixed $value): bool
    {
        return is_string($value) && in_array($value, self::SUPPORTED, true);
    }

    public static function pick(array $localized, string $locale): mixed
    {
        return $localized[$locale] ?? null;
    }
}
