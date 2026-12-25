<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Data\ContactRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $name = trim((string) $request->input('name', ''));
        $message = trim((string) $request->input('message', ''));

        if ($name === '' || $message === '') {
            return response()->json([
                'status' => 'error',
                'message' => 'Vui lòng nhập họ tên và nội dung cần tư vấn.',
            ], 422);
        }

        (new ContactRepository())->create([
            'name' => $name,
            'email' => trim((string) $request->input('email', '')),
            'phone' => trim((string) $request->input('phone', '')),
            'service' => trim((string) $request->input('service', '')),
            'message' => $message,
            'ip' => (string) $request->ip(),
            'user_agent' => (string) $request->userAgent(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi sớm nhất.',
        ]);
    }
}

