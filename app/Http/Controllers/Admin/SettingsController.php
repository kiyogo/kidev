<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesUploads;
use App\Support\Data\AppData;
use App\Support\Data\SettingsRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class SettingsController extends BaseAdminController
{
    use HandlesUploads;

    public function index(Request $request)
    {
        return $this->adminView($request, 'admin.settings.index', [
            'siteSettings' => (new SettingsRepository())->get(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $repo = new SettingsRepository();
        $current = $repo->get();

        $logo = AppData::normalizeMediaPath((string) $request->input('existing_logo', ''));
        $favicon = AppData::normalizeMediaPath((string) $request->input('existing_favicon', ''));
        $shareLogo = AppData::normalizeMediaPath((string) $request->input('existing_share_logo', ''));

        if ($request->hasFile('logo')) {
            $logo = $this->storePublicUpload($request->file('logo'));
        }

        if ($request->hasFile('favicon')) {
            $favicon = $this->storePublicUpload($request->file('favicon'));
        }

        if ($request->hasFile('share_logo')) {
            $shareLogo = $this->storePublicUpload($request->file('share_logo'));
        }

        $partners = collect($request->input('existing_partners', []))
            ->map(fn ($url) => ['image' => AppData::normalizeMediaPath((string) $url), 'name' => ''])
            ->filter(fn (array $item) => $item['image'] !== '')
            ->values()
            ->all();

        foreach ($this->uploadedFiles($request, 'partners') as $file) {
            $partners[] = [
                'image' => $this->storePublicUpload($file),
                'name' => '',
            ];
        }

        $repo->save([
            'site_name' => trim((string) $request->input('site_name', $current['site_name'] ?? 'KIYODEV')),
            'logo' => $logo,
            'favicon' => $favicon,
            'share_logo' => $shareLogo,
            'partners' => $partners,
        ]);

        return redirect()->route('admin.settings')->with('success', 'Đã cập nhật cài đặt website.');
    }
}
