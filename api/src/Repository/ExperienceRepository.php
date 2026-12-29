<?php

declare(strict_types=1);

namespace App\Repository;

use App\Content\YamlContent;
use App\Locale;

final class ExperienceRepository
{
    public function __construct(private readonly YamlContent $content)
    {
    }

    public function find(string $locale): array
    {
        $items = array_map(
            static fn (array $item): array => [
                'id' => $item['id'],
                'role' => Locale::pick($item['role'], $locale),
                'location' => Locale::pick($item['location'], $locale),
                'startDate' => (string) $item['startDate'],
                'endDate' => isset($item['endDate']) ? (string) $item['endDate'] : null,
                'description' => Locale::pick($item['description'], $locale),
                'technologies' => $item['technologies'],
                'draft' => !empty($item['draft']),
            ],
            $this->content->read('experience'),
        );

        usort($items, static fn (array $a, array $b): int => strcmp($b['startDate'], $a['startDate']));

        return $items;
    }
}
