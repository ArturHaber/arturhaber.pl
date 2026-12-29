<?php

declare(strict_types=1);

namespace App\Repository;

use App\Content\YamlContent;
use App\Locale;

final class ContactRepository
{
    public function __construct(private readonly YamlContent $content)
    {
    }

    public function find(string $locale): array
    {
        $contact = $this->content->read('contact');

        return [
            'email' => $contact['email'],
            'links' => $contact['links'],
        ];
    }
}
