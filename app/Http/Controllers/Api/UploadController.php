<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Data\AppData;
use App\Support\Data\TokenAuth;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class UploadController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        (new TokenAuth())->guard($request);

        if (!$request->hasFile('file') || !$request->file('file')?->isValid()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Không có file hợp lệ được tải lên.',
            ], 422);
        }

        $file = $request->file('file');

        if (($file?->getSize() ?? 0) > 15 * 1024 * 1024) {
            return response()->json([
                'status' => 'error',
                'message' => 'File vượt quá kích thước cho phép 15MB.',
            ], 422);
        }

        $extension = strtolower($file?->getClientOriginalExtension() ?? '');
        $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'zip', 'rar', 'json', 'txt'];
        if ($extension === '' || !in_array($extension, $allowed, true)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Định dạng file chưa được hỗ trợ.',
            ], 422);
        }

        $relativeDirectory = 'uploads/' . now()->format('Y/m');
        $directory = public_path($relativeDirectory);

        if (!is_dir($directory)) {
            mkdir($directory, 0777, true);
        }

        $safeName = AppData::slugify(pathinfo($file?->getClientOriginalName() ?? 'file', PATHINFO_FILENAME));
        if ($safeName === '') {
            $safeName = 'tep-tin';
        }

        $fileName = $safeName . '-' . now()->format('YmdHis') . '-' . Str::lower(Str::random(8)) . '.' . $extension;
        $file->move($directory, $fileName);

        return response()->json([
            'status' => 'success',
            'data' => [
                'url' => $relativeDirectory . '/' . $fileName,
                'name' => $file->getClientOriginalName(),
            ],
        ]);
    }
}
