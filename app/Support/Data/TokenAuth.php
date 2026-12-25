<?php

declare(strict_types=1);

namespace App\Support\Data;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Support\Facades\Hash;

class TokenAuth
{
    public function attempt(string $username, string $password): ?array
    {
        if (User::count() === 0) {
            $user = User::create([
                'username' => $username,
                'name' => 'Administrator',
                'password' => Hash::make($password),
            ]);

            $token = (new TokenRepository())->create((int) $user->id);

            return [
                'token' => $token,
                'user' => [
                    'id' => (int) $user->id,
                    'username' => (string) $user->username,
                    'name' => (string) ($user->name ?? 'Administrator'),
                ],
            ];
        }

        $user = User::where('username', $username)->first();

        if (!$user || !Hash::check($password, $user->password)) {
            return null;
        }

        $token = (new TokenRepository())->create((int) $user->id);

        return [
            'token' => $token,
            'user' => [
                'id' => (int) $user->id,
                'username' => (string) $user->username,
                'name' => (string) ($user->name ?? 'Administrator'),
            ],
        ];
    }

    public function guard(Request $request): array
    {
        $authHeader = (string) $request->header('Authorization', '');

        if (!preg_match('/^Bearer\s+(.+)$/i', $authHeader, $matches)) {
            throw new HttpResponseException(response()->json([
                'status' => 'error',
                'message' => 'Bạn chưa đăng nhập.',
            ], 401));
        }

        $tokenRecord = (new TokenRepository())->findValid(trim($matches[1]));

        if (!$tokenRecord) {
            throw new HttpResponseException(response()->json([
                'status' => 'error',
                'message' => 'Phiên đăng nhập đã hết hạn.',
            ], 401));
        }

        $user = User::find((int) $tokenRecord['user_id']);
        if (!$user) {
            throw new HttpResponseException(response()->json([
                'status' => 'error',
                'message' => 'Người dùng không tồn tại.',
            ], 401));
        }

        return [
            'id' => (int) $user->id,
            'username' => (string) $user->username,
            'name' => (string) ($user->name ?? 'Administrator'),
        ];
    }
}
