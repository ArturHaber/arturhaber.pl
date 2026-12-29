<?php

declare(strict_types=1);

namespace App\Repository;

use App\Content\YamlContent;
use App\Locale;

final class SkillsRepository
{
    public function __construct(private readonly YamlContent $content)
    {
    }

    public function find(string $locale): array
    {
        return array_map(
            static fn (array $group): array => [
                'id' => $group['id'],
                'title' => Locale::pick($group['title'], $locale),

                'items' => array_map(
                    static fn (string|array $item): string => is_array($item) ? (string) Locale::pick($item, $locale) : $item,
                    $group['items'],
                ),
            ],
            $this->content->read('skills'),
        );
    }
}
