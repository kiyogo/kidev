<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Data\AppData;
use App\Support\Data\CollectionRepository;
use App\Support\Data\ContactRepository;
use App\Support\Data\InterfaceRepository;
use App\Support\Data\NewsRepository;
use App\Support\Data\ProjectRepository;
use App\Support\Data\TokenAuth;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminContentController extends Controller
{
    public function interfaces(Request $request): JsonResponse
    {
        return $this->handleCollection($request, new InterfaceRepository(), fn (array $item): array => $this->sanitizeInterface($item));
    }

    public function projects(Request $request): JsonResponse
    {
        return $this->handleCollection($request, new ProjectRepository(), fn (array $item): array => $this->sanitizeProject($item));
    }

    public function news(Request $request): JsonResponse
    {
        return $this->handleCollection($request, new NewsRepository(), fn (array $item): array => $this->sanitizeNews($item));
    }

    public function stats(Request $request): JsonResponse
    {
        (new TokenAuth())->guard($request);

        return response()->json([
            'status' => 'success',
            'data' => [
                'interfaces' => (new InterfaceRepository())->count(),
                'projects' => (new ProjectRepository())->count(),
                'news' => (new NewsRepository())->count(),
                'contacts' => (new ContactRepository())->count(),
            ],
        ]);
    }

    private function handleCollection(Request $request, CollectionRepository $repo, callable $sanitize): JsonResponse
    {
        (new TokenAuth())->guard($request);

        if ($request->isMethod('get')) {
            return response()->json([
                'status' => 'success',
                'data' => $repo->all(),
            ]);
        }

        if ($request->isMethod('post')) {
            $item = $request->input('item');

            if (!is_array($item)) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Dữ liệu gửi lên không hợp lệ.',
                ], 422);
            }

            $clean = $sanitize($item);
            if (trim((string) ($clean['title'] ?? '')) === '') {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Vui lòng nhập tiêu đề.',
                ], 422);
            }

            $saved = $repo->save($clean);

            return response()->json([
                'status' => 'success',
                'data' => $saved,
            ]);
        }

        $id = (int) $request->query('id', 0);
        if ($id <= 0) {
            return response()->json([
                'status' => 'error',
                'message' => 'Thiếu ID cần xóa.',
            ], 422);
        }

        $repo->deleteById($id);

        return response()->json([
            'status' => 'success',
            'message' => 'Đã xóa dữ liệu.',
        ]);
    }

    private function sanitizeInterface(array $item): array
    {
        $price = max(0, (int) ($item['price'] ?? 0));
        $priceOriginal = max(0, (int) ($item['price_original'] ?? 0));
        $discount = ($priceOriginal > $price && $price > 0)
            ? (int) round((($priceOriginal - $price) / $priceOriginal) * 100)
            : 0;

        $images = $this->normalizeFileItems($item['images'] ?? []);
        $docsFiles = $this->normalizeFileItems($item['docs_files'] ?? []);
        $image = AppData::normalizeMediaPath((string) ($item['image'] ?? ''));
        if ($image === '' && isset($images[0]['url'])) {
            $image = $images[0]['url'];
        }

        $docsFile = AppData::normalizeMediaPath((string) ($item['docs_file'] ?? ''));
        if ($docsFile === '' && isset($docsFiles[0]['url'])) {
            $docsFile = $docsFiles[0]['url'];
        }

        return [
            'id' => isset($item['id']) && $item['id'] !== '' ? (int) $item['id'] : null,
            'title' => trim((string) ($item['title'] ?? '')),
            'slug' => trim((string) ($item['slug'] ?? '')),
            'price' => $price,
            'price_original' => $priceOriginal,
            'discount' => $discount,
            'image' => $image,
            'images' => $images,
            'tags' => AppData::cleanStringList($item['tags'] ?? []),
            'description' => (string) ($item['description'] ?? ''),
            'docs_file' => $docsFile,
            'docs_files' => $docsFiles,
        ];
    }

    private function sanitizeProject(array $item): array
    {
        return [
            'id' => isset($item['id']) && $item['id'] !== '' ? (int) $item['id'] : null,
            'title' => trim((string) ($item['title'] ?? '')),
            'slug' => trim((string) ($item['slug'] ?? '')),
            'image' => AppData::normalizeMediaPath((string) ($item['image'] ?? '')),
            'description' => trim((string) ($item['description'] ?? '')),
            'long_description' => (string) ($item['long_description'] ?? ''),
            'tags' => AppData::cleanStringList($item['tags'] ?? []),
            'features' => AppData::cleanStringList($item['features'] ?? []),
        ];
    }

    private function sanitizeNews(array $item): array
    {
        $date = trim((string) ($item['date'] ?? ''));
        if ($date === '') {
            $date = now()->format('Y-m-d');
        }

        return [
            'id' => isset($item['id']) && $item['id'] !== '' ? (int) $item['id'] : null,
            'title' => trim((string) ($item['title'] ?? '')),
            'slug' => trim((string) ($item['slug'] ?? '')),
            'image' => AppData::normalizeMediaPath((string) ($item['image'] ?? '')),
            'date' => $date,
            'description' => (string) ($item['description'] ?? ''),
        ];
    }

    private function normalizeFileItems(mixed $items): array
    {
        if (!is_array($items)) {
            return [];
        }

        $normalized = [];

        foreach ($items as $item) {
            $url = '';
            $name = '';

            if (is_string($item)) {
                $url = AppData::normalizeMediaPath($item);
                $name = basename(parse_url($url, PHP_URL_PATH) ?: $url);
            } elseif (is_array($item)) {
                $url = AppData::normalizeMediaPath((string) ($item['url'] ?? ''));
                $name = trim((string) ($item['name'] ?? ''));
            }

            if ($url === '') {
                continue;
            }

            if ($name === '') {
                $name = basename(parse_url($url, PHP_URL_PATH) ?: $url);
            }

            $normalized[] = [
                'url' => $url,
                'name' => $name,
            ];
        }

        return $normalized;
    }
}

