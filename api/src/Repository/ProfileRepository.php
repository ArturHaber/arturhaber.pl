<?php

declare(strict_types=1);

namespace App\Repository;

use App\Content\YamlContent;
use App\Locale;

final class ProfileRepository
{
    public function __construct(private readonly YamlContent $content)
    {
    }

    public function find(string $locale): array
    {
        $profile = $this->content->read('profile');
        $summary = $profile['summary'];
        $about = $profile['about'];
        $focus = $profile['currentFocus'];

        return [
            'fullName' => $profile['fullName'],
            'role' => Locale::pick($profile['role'], $locale),
            'experienceSince' => $profile['experienceSince'],
            'summary' => Locale::pick($summary, $locale),
            'about' => Locale::pick($about, $locale),
            'currentFocus' => [
                'description' => Locale::pick($focus['description'], $locale),
            ],
            'photo' => $profile['photo'] ?? null,
            'cv' => Locale::pick($profile['cv'], $locale),

            'draft' => array_values(array_filter([
                !empty($summary['draft']) ? 'summary' : null,
                !empty($about['draft']) ? 'about' : null,
            ])),
        ];
    }
}
