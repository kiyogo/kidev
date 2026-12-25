<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Data\InterfaceRepository;
use App\Support\Data\NewsRepository;
use App\Support\Data\ProjectRepository;
use App\Support\Data\SettingsRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicContentController extends Controller
{
    public function settings(): JsonResponse
    {
        return response()->json((new SettingsRepository())->get());
    }

    public function interfaces(): JsonResponse
    {
        return response()->json((new InterfaceRepository())->all());
    }

    public function projects(Request $request): JsonResponse
    {
        $repo = new ProjectRepository();
        $slug = trim((string) $request->query('slug', ''));

        if ($slug !== '') {
            $project = $repo->findBySlug($slug);
            if (!$project) {
                return response()->json(['message' => 'Không tìm thấy dự án.'], 404);
            }

            return response()->json($project);
        }

        return response()->json($repo->all());
    }

    public function news(Request $request): JsonResponse
    {
        $repo = new NewsRepository();
        $slug = trim((string) $request->query('slug', ''));

        if ($slug !== '') {
            $article = $repo->findBySlug($slug);
            if (!$article) {
                return response()->json(['message' => 'Không tìm thấy bài viết.'], 404);
            }

            return response()->json($article);
        }

        return response()->json($repo->all());
    }
}

