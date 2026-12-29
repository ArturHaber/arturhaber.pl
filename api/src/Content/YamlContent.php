<?php

declare(strict_types=1);

namespace App\Content;

use Symfony\Component\Yaml\Exception\ParseException;
use Symfony\Component\Yaml\Yaml;

final class YamlContent
{
    private array $loaded = [];

    public function __construct(private readonly string $directory)
    {
    }

    public function read(string $name): array
    {
        if (isset($this->loaded[$name])) {
            return $this->loaded[$name];
        }

        $path = sprintf('%s/%s.yaml', $this->directory, $name);

        if (!is_file($path)) {
            throw new ContentException(sprintf('Content file "%s" does not exist.', $name));
        }

        try {
            $parsed = Yaml::parseFile($path);
        } catch (ParseException $exception) {
            throw new ContentException(sprintf('Content file "%s" is not valid YAML: %s', $name, $exception->getMessage()), 0, $exception);
        }

        if (!is_array($parsed)) {
            throw new ContentException(sprintf('Content file "%s" must contain a map or a list.', $name));
        }

        return $this->loaded[$name] = $parsed;
    }
}
