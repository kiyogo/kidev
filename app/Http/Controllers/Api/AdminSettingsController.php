<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Data\AppData;
use App\Support\Data\SettingsRepository;
use App\Support\Data\TokenAuth;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminSettingsController extends Controller
{
    public function handle(Request $request): JsonResponse
    {
        (new TokenAuth())->guard($request);
        $repo = new SettingsRepository();

        if ($request->isMethod('get')) {
            return response()->json([
                'status' => 'success',
                'data' => $repo->get(),
            ]);
        }

        $current = $repo->get();
        $saved = $repo->save([
            'site_name' => trim((string) $request->input('site_name', $current['site_name'] ?? 'KIYODEV')),
            'logo' => AppData::normalizeMediaPath((string) $request->input('logo', '')),
            'favicon' => AppData::normalizeMediaPath((string) $request->input('favicon', '')),
            'share_logo' => AppData::normalizeMediaPath((string) $request->input('share_logo', '')),
            'partners' => $this->normalizePartners($request->input('partners', [])),
        ]);

        return response()->json([
            'status' => 'success',
            'data' => $saved,
        ]);
    }

    private function normalizePartners(mixed $items): array
    {
        if (!is_array($items)) {
            return [];
        }

        $partners = [];
        foreach ($items as $item) {
            if (!is_array($item)) {
                continue;
            }

            $image = AppData::normalizeMediaPath((string) ($item['image'] ?? ''));
            if ($image === '') {
                continue;
            }

            $partners[] = [
                'image' => $image,
                'name' => trim((string) ($item['name'] ?? '')),
            ];
        }

        return $partners;
    }
}

