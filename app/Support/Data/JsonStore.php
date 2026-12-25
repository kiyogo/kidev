<?php

declare(strict_types=1);

namespace App\Support\Data;

class JsonStore
{
    public static function read(string $path, mixed $default): mixed
    {
        if (!is_file($path)) {
            self::write($path, $default);
            return $default;
        }

        $contents = file_get_contents($path);
        if ($contents === false || trim($contents) === '') {
            self::write($path, $default);
            return $default;
        }

        $decoded = json_decode($contents, true);
        if (json_last_error() !== JSON_ERROR_NONE) {
            self::write($path, $default);
            return $default;
        }

        return $decoded;
    }

    public static function write(string $path, mixed $data): void
    {
        $directory = dirname($path);
        if (!is_dir($directory)) {
            mkdir($directory, 0777, true);
        }

        file_put_contents(
            $path,
            json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
            LOCK_EX
        );
    }
}
