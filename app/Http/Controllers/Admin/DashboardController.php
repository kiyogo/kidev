<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Support\Data\ContactRepository;
use App\Support\Data\InterfaceRepository;
use App\Support\Data\NewsRepository;
use App\Support\Data\ProjectRepository;
use Illuminate\Http\Request;

class DashboardController extends BaseAdminController
{
    public function index(Request $request)
    {
        return $this->adminView($request, 'admin.dashboard', [
            'stats' => [
                ['label' => 'Mẫu giao diện', 'value' => (new InterfaceRepository())->count(), 'tone' => 'blue'],
                ['label' => 'Dự án', 'value' => (new ProjectRepository())->count(), 'tone' => 'green'],
                ['label' => 'Tin tức', 'value' => (new NewsRepository())->count(), 'tone' => 'gold'],
                ['label' => 'Liên hệ', 'value' => (new ContactRepository())->count(), 'tone' => 'rose'],
            ],
        ]);
    }
}
