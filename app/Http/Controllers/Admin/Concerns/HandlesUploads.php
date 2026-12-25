<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\Concerns;

use App\Support\Data\AppData;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

trait HandlesUploads
{
    protected function storePublicUpload(UploadedFile $file, string $folder = 'uploads'): string
    {
        $directory = public_path(trim($folder, '/') . '/' . now()->format('Y/m'));

        if (!is_dir($directory)) {
            mkdir($directory, 0777, true);
        }

        $name = AppData::slugify(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        if ($name === '') {
            $name = 'tep-tin';
        }

        $filename = $name . '-' . now()->format('YmdHis') . '-' . Str::lower(Str::random(8)) . '.' . strtolower($file->getClientOriginalExtension());
        $file->move($directory, $filename);

        return trim($folder, '/') . '/' . now()->format('Y/m') . '/' . $filename;
    }

    protected function uploadedFiles(Request $request, string $field): array
    {
        $files = $request->file($field);

        if ($files === null) {
            return [];
        }

        $files = is_array($files) ? $files : [$files];

        return array_values(array_filter($files, fn ($file): bool => $file instanceof UploadedFile && $file->isValid()));
    }
}

