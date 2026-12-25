<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesUploads;
use App\Support\Data\AppData;
use App\Support\Data\ProjectRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ProjectsController extends BaseAdminController
{
    use HandlesUploads;

    public function index(Request $request)
    {
        $repo = new ProjectRepository();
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

        return $this->adminView($request, 'admin.projects.index', [
            'items' => $items,
            'selected' => $selected,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'long_description' => ['nullable', 'string'],
            'tags' => ['nullable', 'string'],
            'features' => ['nullable', 'string'],
        ], [
            'title.required' => 'Vui lòng nhập tiêu đề dự án.',
        ]);

        $image = AppData::normalizeMediaPath((string) $request->input('existing_image', ''));
        if ($request->hasFile('image')) {
            $image = $this->storePublicUpload($request->file('image'));
        }

        $saved = (new ProjectRepository())->save([
            'id' => $request->filled('id') ? (int) $request->input('id') : null,
            'title' => trim($validated['title']),
            'slug' => trim((string) ($validated['slug'] ?? '')),
            'image' => $image,
            'description' => trim((string) ($validated['description'] ?? '')),
            'long_description' => (string) ($validated['long_description'] ?? ''),
            'tags' => AppData::cleanStringList($validated['tags'] ?? ''),
            'features' => AppData::cleanStringList($validated['features'] ?? ''),
        ]);

        return redirect()->route('admin.projects', ['id' => $saved['id']])->with('success', 'Đã lưu dự án.');
    }

    public function destroy(Request $request, int $id): RedirectResponse
    {
        (new ProjectRepository())->deleteById($id);

        return redirect()->route('admin.projects')->with('success', 'Đã xóa dự án.');
    }
}
