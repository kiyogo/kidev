<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function showLogin(): View|RedirectResponse
    {
        if (session()->has('admin_user_id')) {
            return redirect()->route('admin.dashboard');
        }

        return view('admin.auth.login');
    }

    public function login(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'username' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string', 'max:255'],
        ], [
            'username.required' => 'Vui lòng nhập tên đăng nhập.',
            'password.required' => 'Vui lòng nhập mật khẩu.',
        ]);

        $username = trim($validated['username']);
        $password = $validated['password'];

        if (User::count() === 0) {
            $user = User::create([
                'username' => $username,
                'name' => 'Administrator',
                'password' => Hash::make($password),
            ]);

            $request->session()->put('admin_user_id', $user->id);
            $request->session()->regenerate();

            return redirect()->route('admin.dashboard')
                ->with('success', 'Đã tạo tài khoản quản trị đầu tiên và đăng nhập thành công.');
        }

        $user = User::where('username', $username)->first();

        if (!$user || !Hash::check($password, $user->password)) {
            return back()
                ->withInput($request->except('password'))
                ->with('error', 'Tên đăng nhập hoặc mật khẩu không đúng.');
        }

        $request->session()->put('admin_user_id', $user->id);
        $request->session()->regenerate();

        return redirect()->route('admin.dashboard')
            ->with('success', 'Đăng nhập thành công.');
    }

    public function logout(Request $request): RedirectResponse
    {
        $request->session()->forget('admin_user_id');
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login')->with('success', 'Bạn đã đăng xuất.');
    }
}
