<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesUploads;
use App\Support\Data\AppData;
use App\Support\Data\NewsRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class NewsController extends BaseAdminController
{
    use HandlesUploads;

    public function index(Request $request)
    {
        $repo = new NewsRepository();
        $items = $repo->all();
        $selected = null;
        $id = (int) $request->query('id', 0);

        if ($id > 0) {
            foreach ($items as $item) {
                if ((int) ($item['id'] ?? 0) === $id) {
                    $selected = $item;
                    break;
                }
            }
        }

        return $this->adminView($request, 'admin.news.index', [
            'items' => $items,
            'selected' => $selected,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255'],
            'date' => ['nullable', 'date'],
            'description' => ['nullable', 'string'],
        ], [
            'title.required' => 'Vui lòng nhập tiêu đề bài viết.',
        ]);

        $image = AppData::normalizeMediaPath((string) $request->input('existing_image', ''));
        if ($request->hasFile('image')) {
            $image = $this->storePublicUpload($request->file('image'));
        }

        $saved = (new NewsRepository())->save([
            'id' => $request->filled('id') ? (int) $request->input('id') : null,
            'title' => trim($validated['title']),
            'slug' => trim((string) ($validated['slug'] ?? '')),
            'image' => $image,
            'date' => (string) ($validated['date'] ?? now()->format('Y-m-d')),
            'description' => (string) ($validated['description'] ?? ''),
        ]);

        return redirect()->route('admin.news', ['id' => $saved['id']])->with('success', 'Đã lưu bài viết.');
    }

    public function destroy(Request $request, int $id): RedirectResponse
    {
        (new NewsRepository())->deleteById($id);

        return redirect()->route('admin.news')->with('success', 'Đã xóa bài viết.');
    }
}
