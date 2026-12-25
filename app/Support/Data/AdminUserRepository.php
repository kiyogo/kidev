<?php

declare(strict_types=1);

namespace App\Support\Data;

class AdminUserRepository
{
    private string $fileName = 'admin_users.json';

    public function all(): array
    {
        $users = JsonStore::read($this->filePath(), $this->defaults());
        return is_array($users) ? array_values($users) : $this->defaults();
    }

    public function count(): int
    {
        return count($this->all());
    }

    public function findByUsername(string $username): ?array
    {
        foreach ($this->all() as $user) {
            if (($user['username'] ?? '') === $username) {
                return $user;
            }
        }

        return null;
    }

    public function findById(int $id): ?array
    {
        foreach ($this->all() as $user) {
            if ((int) ($user['id'] ?? 0) === $id) {
                return $user;
            }
        }

        return null;
    }

    public function create(string $username, string $password, ?string $name = null): array
    {
        $users = $this->all();
        $maxId = 0;

        foreach ($users as $user) {
            $maxId = max($maxId, (int) ($user['id'] ?? 0));
        }

        $user = [
            'id' => $maxId + 1,
            'username' => trim($username),
            'name' => trim((string) ($name ?? '')) !== '' ? trim((string) $name) : 'Administrator',
            'password_hash' => password_hash($password, PASSWORD_DEFAULT),
            'created_at' => now()->toIso8601String(),
        ];

        array_unshift($users, $user);
        JsonStore::write($this->filePath(), array_values($users));

        return $user;
    }

    private function defaults(): array
    {
        return [];
    }

    private function filePath(): string
    {
        return AppData::dataPath($this->fileName);
    }
}
