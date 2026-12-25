<?php

declare(strict_types=1);

namespace App\Support\Data;

use Illuminate\Support\Carbon;

class TokenRepository
{
    private string $fileName = 'admin_tokens.json';

    public function create(int $userId): string
    {
        $records = $this->purgeExpired();
        $token = bin2hex(random_bytes(32));

        array_unshift($records, [
            'token' => $token,
            'user_id' => $userId,
            'created_at' => now()->toIso8601String(),
            'expires_at' => now()->addDays(30)->toIso8601String(),
        ]);

        JsonStore::write($this->filePath(), $records);

        return $token;
    }

    public function findValid(string $token): ?array
    {
        foreach ($this->purgeExpired() as $record) {
            if (hash_equals((string) ($record['token'] ?? ''), $token)) {
                return $record;
            }
        }

        return null;
    }

    private function purgeExpired(): array
    {
        $records = JsonStore::read($this->filePath(), []);
        $records = is_array($records) ? array_values($records) : [];
        $now = now();

        $records = array_values(array_filter($records, static function (array $record) use ($now): bool {
            if (empty($record['expires_at'])) {
                return true;
            }

            try {
                return $now->lessThan(Carbon::parse((string) $record['expires_at']));
            } catch (\Throwable) {
                return false;
            }
        }));

        JsonStore::write($this->filePath(), $records);

        return $records;
    }

    private function filePath(): string
    {
        return AppData::dataPath($this->fileName);
    }
}

