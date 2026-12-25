<?php

declare(strict_types=1);

namespace App\Support\Data;

use App\Models\Contact;

class ContactRepository
{
    public function all(): array
    {
        return Contact::query()
            ->orderByDesc('date')
            ->orderByDesc('id')
            ->get()
            ->toArray();
    }

    public function count(): int
    {
        return Contact::query()->count();
    }

    public function create(array $contact): array
    {
        return Contact::query()->create(array_merge([
            'status' => 'unread',
            'date' => now(),
        ], $contact))->toArray();
    }
}
