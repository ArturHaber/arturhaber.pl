<?php

declare(strict_types=1);

namespace App\Contact;

final class ContactMessage
{
    private const NAME = [2, 100];
    private const EMAIL_MAX = 254;
    private const MESSAGE = [10, 5000];

    private function __construct(
        public readonly string $name,
        public readonly string $email,
        public readonly string $message,
    ) {
    }

    public static function fromInput(mixed $input): array
    {
        $source = is_array($input) ? $input : [];
        $name = self::read($source, 'name');
        $email = self::read($source, 'email');
        $message = self::read($source, 'message');
        $violations = [];

        self::checkLength($violations, 'name', $name, self::NAME[0], self::NAME[1]);
        self::checkLength($violations, 'message', $message, self::MESSAGE[0], self::MESSAGE[1]);

        if ($email === '') {
            $violations[] = ['field' => 'email', 'code' => 'required'];
        } elseif (mb_strlen($email) > self::EMAIL_MAX) {
            $violations[] = ['field' => 'email', 'code' => 'too_long'];
        } elseif (!preg_match('/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/', $email)) {
            $violations[] = ['field' => 'email', 'code' => 'invalid_email'];
        }

        return $violations ? [null, $violations] : [new self($name, $email, $message), []];
    }

    private static function read(array $source, string $key): string
    {
        return is_string($source[$key] ?? null) ? trim($source[$key]) : '';
    }

    private static function checkLength(array &$violations, string $field, string $value, int $min, int $max): void
    {
        if ($value === '') {
            $violations[] = ['field' => $field, 'code' => 'required'];
        } elseif (mb_strlen($value) < $min) {
            $violations[] = ['field' => $field, 'code' => 'too_short'];
        } elseif (mb_strlen($value) > $max) {
            $violations[] = ['field' => $field, 'code' => 'too_long'];
        }
    }
}
