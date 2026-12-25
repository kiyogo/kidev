<?php

declare(strict_types=1);

namespace App\Support\Data;

class AppData
{
    public static function dataPath(string $file = ''): string
    {
        $base = storage_path('app/data');
        return $file === '' ? $base : $base . DIRECTORY_SEPARATOR . $file;
    }

    public static function publicBasePath(): string
    {
        $base = rtrim((string) config('app.url', ''), '/');

        if ($base !== '') {
            $path = parse_url($base, PHP_URL_PATH);
            if (is_string($path) && $path !== '') {
                return '/' . trim($path, '/') . '/';
            }
        }

        return '/';
    }

    public static function isRemoteUrl(string $value): bool
    {
        return preg_match('/^https?:\/\//i', $value) === 1;
    }

    public static function normalizeMediaPath(?string $value): string
    {
        $value = trim((string) $value);

        if ($value === '') {
            return '';
        }

        if (self::isRemoteUrl($value)) {
            return $value;
        }

        $basePath = self::publicBasePath();
        if (str_starts_with($value, $basePath)) {
            return ltrim(substr($value, strlen($basePath)), '/');
        }

        return ltrim($value, '/');
    }

    public static function slugify(?string $value): string
    {
        $value = trim((string) $value);
        if ($value === '') {
            return '';
        }

        $normalized = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $value);
        $normalized = $normalized !== false ? $normalized : $value;
        $normalized = strtolower($normalized);
        $normalized = preg_replace('/[^a-z0-9]+/', '-', $normalized) ?? '';

        return trim($normalized, '-') ?: 'item';
    }

    public static function uniqueSlug(string $slug, string $title, array $records, ?int $ignoreId = null): string
    {
        $base = self::slugify($slug !== '' ? $slug : $title);
        $used = [];

        foreach ($records as $record) {
            $recordId = isset($record['id']) ? (int) $record['id'] : null;
            if ($ignoreId !== null && $recordId === $ignoreId) {
                continue;
            }

            $recordSlug = self::slugify((string) ($record['slug'] ?? ''));
            if ($recordSlug !== '') {
                $used[$recordSlug] = true;
            }
        }

        if (!isset($used[$base])) {
            return $base;
        }

        $suffix = 2;
        while (isset($used[$base . '-' . $suffix])) {
            $suffix++;
        }

        return $base . '-' . $suffix;
    }

    public static function cleanStringList(mixed $value): array
    {
        $items = is_array($value) ? $value : preg_split('/[\r\n,]+/', (string) $value);

        if (!is_array($items)) {
            return [];
        }

        $clean = [];
        foreach ($items as $item) {
            $item = trim((string) $item);
            if ($item !== '') {
                $clean[] = $item;
            }
        }

        return array_values(array_unique($clean));
    }
}

