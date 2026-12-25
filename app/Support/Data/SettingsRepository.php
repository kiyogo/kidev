<?php

declare(strict_types=1);

namespace App\Support\Data;

class SettingsRepository
{
    private string $fileName = 'site_settings.json';

    public function get(): array
    {
        $settings = JsonStore::read($this->filePath(), $this->defaults());

        if (!is_array($settings)) {
            $settings = $this->defaults();
        }

        $settings['partners'] = is_array($settings['partners'] ?? null) ? array_values($settings['partners']) : [];

        return array_replace($this->defaults(), $settings);
    }

    public function save(array $settings): array
    {
        $merged = array_replace($this->get(), $settings);
        $merged['partners'] = is_array($merged['partners'] ?? null) ? array_values($merged['partners']) : [];
        $merged['updated_at'] = now()->toIso8601String();

        JsonStore::write($this->filePath(), $merged);

        return $merged;
    }

    private function defaults(): array
    {
        return [
            'site_name' => 'KIYODEV',
            'logo' => '',
            'favicon' => '',
            'share_logo' => '',
            'partners' => [],
            'updated_at' => now()->toIso8601String(),
        ];
    }

    private function filePath(): string
    {
        return AppData::dataPath($this->fileName);
    }
}

