<?php

use App\Http\Controllers\Api\AdminContentController;
use App\Http\Controllers\Api\AdminSettingsController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\PublicContentController;
use App\Http\Controllers\Api\UploadController;
use Illuminate\Support\Facades\Route;

Route::get('/settings.php', [PublicContentController::class, 'settings']);
Route::get('/interfaces.php', [PublicContentController::class, 'interfaces']);
Route::get('/projects.php', [PublicContentController::class, 'projects']);
Route::get('/news.php', [PublicContentController::class, 'news']);
Route::post('/contact.php', [ContactController::class, 'store']);

Route::prefix('/v1')->group(function (): void {
    Route::post('/auth.php', [AuthController::class, 'login']);

    Route::prefix('/admin')->group(function (): void {
        Route::match(['get', 'post'], '/settings.php', [AdminSettingsController::class, 'handle']);
        Route::match(['get', 'post', 'delete'], '/interfaces.php', [AdminContentController::class, 'interfaces']);
        Route::match(['get', 'post', 'delete'], '/projects.php', [AdminContentController::class, 'projects']);
        Route::match(['get', 'post', 'delete'], '/news.php', [AdminContentController::class, 'news']);
        Route::get('/stats.php', [AdminContentController::class, 'stats']);
        Route::post('/upload.php', [UploadController::class, 'store']);
    });
});
