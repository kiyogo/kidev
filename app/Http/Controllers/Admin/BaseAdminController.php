<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\Data\SettingsRepository;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

abstract class BaseAdminController extends Controller
{
    protected function adminView(Request $request, string $view, array $data = []): View
    {
        $userId = (int) $request->session()->get('admin_user_id');
        $user = User::find($userId);

        return view($view, array_merge($data, [
            'adminUser' => $user,
            'settings' => (new SettingsRepository())->get(),
        ]));
    }
}

