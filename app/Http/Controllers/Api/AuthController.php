<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Data\TokenAuth;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $username = trim((string) $request->input('username', ''));
        $password = (string) $request->input('password', '');

        if ($username === '' || $password === '') {
            return response()->json([
                'status' => 'error',
                'message' => 'Vui lòng nhập tên đăng nhập và mật khẩu.',
            ], 422);
        }

        $auth = (new TokenAuth())->attempt($username, $password);

        if ($auth === null) {
            return response()->json([
                'status' => 'error',
                'message' => 'Tên đăng nhập hoặc mật khẩu không đúng.',
            ], 401);
        }

        return response()->json([
            'status' => 'success',
            'data' => $auth,
        ]);
    }
}
