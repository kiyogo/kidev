<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesUploads;
use App\Support\Data\AppData;
use App\Support\Data\InterfaceRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class InterfacesController extends BaseAdminController
{
    use HandlesUploads;

    public function index(Request $request)
    {
        $repo = new InterfaceRepository();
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

        return $this->adminView($request, 'admin.interfaces.index', [
            'items' => $items,
            'selected' => $selected,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'price_original' => ['nullable', 'numeric', 'min:0'],
            'tags' => ['nullable', 'string'],
            'description' => ['nullable', 'string'],
        ], [
            'title.required' => 'Vui lòng nhập tiêu đề mẫu giao diện.',
        ]);

        $repo = new InterfaceRepository();
        $existingImages = collect($request->input('existing_images', []))
            ->map(fn ($url) => ['url' => AppData::normalizeMediaPath((string) $url), 'name' => basename((string) $url)])
            ->filter(fn (array $item) => $item['url'] !== '')
            ->values()
            ->all();

        $existingDocs = collect($request->input('existing_docs', []))
            ->map(fn ($url) => ['url' => AppData::normalizeMediaPath((string) $url), 'name' => basename((string) $url)])
            ->filter(fn (array $item) => $item['url'] !== '')
            ->values()
            ->all();

        foreach ($this->uploadedFiles($request, 'gallery_images') as $file) {
            $existingImages[] = [
                'url' => $this->storePublicUpload($file),
                'name' => $file->getClientOriginalName(),
            ];
        }

        foreach ($this->uploadedFiles($request, 'docs_files') as $file) {
            $existingDocs[] = [
                'url' => $this->storePublicUpload($file),
                'name' => $file->getClientOriginalName(),
            ];
        }

        $coverImage = AppData::normalizeMediaPath((string) $request->input('existing_image', ''));
        if ($request->hasFile('image')) {
            $coverImage = $this->storePublicUpload($request->file('image'));
        } elseif ($coverImage === '' && isset($existingImages[0]['url'])) {
            $coverImage = $existingImages[0]['url'];
        }

        $saved = $repo->save([
            'id' => $request->filled('id') ? (int) $request->input('id') : null,
            'title' => trim($validated['title']),
            'slug' => trim((string) ($validated['slug'] ?? '')),
            'price' => (int) ($validated['price'] ?? 0),
            'price_original' => (int) ($validated['price_original'] ?? 0),
            'discount' => (int) (($validated['price_original'] ?? 0) > ($validated['price'] ?? 0) && (int) ($validated['price'] ?? 0) > 0
                ? round((((int) $validated['price_original'] - (int) $validated['price']) / (int) $validated['price_original']) * 100)
                : 0),
            'image' => $coverImage,
            'images' => $existingImages,
            'tags' => AppData::cleanStringList($validated['tags'] ?? ''),
            'description' => (string) ($validated['description'] ?? ''),
            'docs_file' => $existingDocs[0]['url'] ?? '',
            'docs_files' => $existingDocs,
        ]);

        return redirect()->route('admin.interfaces', ['id' => $saved['id']])->with('success', 'Đã lưu mẫu giao diện.');
    }

    public function destroy(Request $request, int $id): RedirectResponse
    {
        (new InterfaceRepository())->deleteById($id);

        return redirect()->route('admin.interfaces')->with('success', 'Đã xóa mẫu giao diện.');
    }
}
