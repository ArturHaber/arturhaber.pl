<?php

declare(strict_types=1);

namespace App\Repository;

use App\Content\YamlContent;
use App\Locale;

final class EmployersRepository
{
    public function __construct(private readonly YamlContent $content)
    {
    }

    public function find(string $locale): array
    {
        $employers = [];

        foreach ($this->content->read('experience') as $item) {
            $company = Locale::pick($item['company'], $locale);
            $employers[$item['id']] = $company;

            if (!isset($item['endDate']) && !isset($employers['current'])) {
                $employers['current'] = $company;
            }
        }

        return $employers;
    }
}
