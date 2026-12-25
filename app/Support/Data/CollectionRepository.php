<?php

declare(strict_types=1);

namespace App\Support\Data;

abstract class CollectionRepository
{
    protected string $fileName = '';
    protected array $defaultRecords = [];

    public function all(): array
    {
        $records = JsonStore::read($this->filePath(), $this->defaultRecords);
        return is_array($records) ? array_values($records) : [];
    }

    public function count(): int
    {
        return count($this->all());
    }

    public function findBySlug(string $slug): ?array
    {
        $slug = AppData::slugify($slug);

        foreach ($this->all() as $record) {
            if (AppData::slugify((string) ($record['slug'] ?? '')) === $slug) {
                return $record;
            }
        }

        return null;
    }

    public function save(array $item): array
    {
        $records = $this->all();
        $id = isset($item['id']) && $item['id'] !== null && $item['id'] !== '' ? (int) $item['id'] : null;
        $existing = null;
        $existingIndex = null;

        if ($id !== null) {
            foreach ($records as $index => $record) {
                if ((int) ($record['id'] ?? 0) === $id) {
                    $existing = $record;
                    $existingIndex = $index;
                    break;
                }
            }
        }

        $title = trim((string) ($item['title'] ?? ''));
        $providedSlug = trim((string) ($item['slug'] ?? ''));
        if ($title !== '' || $providedSlug !== '') {
            $item['slug'] = AppData::uniqueSlug($providedSlug, $title, $records, $id);
        }

        $now = now()->toIso8601String();

        if ($existing === null) {
            $item['id'] = $this->nextId($records);
            $item['created_at'] = $now;
            $item['updated_at'] = $now;
            array_unshift($records, $item);
        } else {
            $item['id'] = $id;
            $item['created_at'] = $existing['created_at'] ?? $now;
            $item['updated_at'] = $now;
            $records[$existingIndex] = array_replace($existing, $item);
        }

        JsonStore::write($this->filePath(), array_values($records));

        return $item;
    }

    public function deleteById(int $id): void
    {
        $records = array_values(array_filter(
            $this->all(),
            static fn (array $record): bool => (int) ($record['id'] ?? 0) !== $id
        ));

        JsonStore::write($this->filePath(), $records);
    }

    protected function filePath(): string
    {
        return AppData::dataPath($this->fileName);
    }

    protected function nextId(array $records): int
    {
        $max = 0;
        foreach ($records as $record) {
            $max = max($max, (int) ($record['id'] ?? 0));
        }

        return $max + 1;
    }
}

