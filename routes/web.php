<?php

use App\Http\Controllers\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Admin\ContactsController as AdminContactsController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\InterfacesController as AdminInterfacesController;
use App\Http\Controllers\Admin\NewsController as AdminNewsController;
use App\Http\Controllers\Admin\ProjectsController as AdminProjectsController;
use App\Http\Controllers\Admin\SettingsController as AdminSettingsController;
use App\Http\Controllers\PublicPageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PublicPageController::class, 'home'])->name('home');
Route::get('/about', [PublicPageController::class, 'about'])->name('about');
Route::get('/pricing', [PublicPageController::class, 'pricing'])->name('pricing');
Route::get('/contact', [PublicPageController::class, 'contact'])->name('contact');
Route::post('/contact', [PublicPageController::class, 'submitContact'])->name('contact.submit');
Route::get('/blog', [PublicPageController::class, 'blogIndex'])->name('blog.index');
Route::get('/blog/{slug}', [PublicPageController::class, 'blogShow'])->name('blog.show');
Route::get('/faq', [PublicPageController::class, 'faq'])->name('faq');
Route::get('/interface', [PublicPageController::class, 'interfacesIndex'])->name('interfaces.index');
Route::get('/interface/{slug}', [PublicPageController::class, 'interfacesShow'])->name('interfaces.show');
Route::get('/procedure', [PublicPageController::class, 'procedure'])->name('procedure');
Route::get('/projects', [PublicPageController::class, 'projectsIndex'])->name('projects.index');
Route::get('/projects/{slug}', [PublicPageController::class, 'projectsShow'])->name('projects.show');
Route::get('/technology', [PublicPageController::class, 'technology'])->name('technology');
Route::get('/testimonials', [PublicPageController::class, 'testimonials'])->name('testimonials');

Route::prefix('admin')->group(function (): void {
    Route::get('/login', [AdminAuthController::class, 'showLogin'])->name('admin.login');
    Route::post('/login', [AdminAuthController::class, 'login'])->name('admin.login.submit');

    Route::middleware('admin.session')->group(function (): void {
        Route::post('/logout', [AdminAuthController::class, 'logout'])->name('admin.logout');
        Route::get('/', fn () => redirect()->route('admin.dashboard'));
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('admin.dashboard');
        Route::get('/interfaces', [AdminInterfacesController::class, 'index'])->name('admin.interfaces');
        Route::post('/interfaces', [AdminInterfacesController::class, 'store'])->name('admin.interfaces.store');
        Route::delete('/interfaces/{id}', [AdminInterfacesController::class, 'destroy'])->name('admin.interfaces.destroy');
        Route::get('/projects', [AdminProjectsController::class, 'index'])->name('admin.projects');
        Route::post('/projects', [AdminProjectsController::class, 'store'])->name('admin.projects.store');
        Route::delete('/projects/{id}', [AdminProjectsController::class, 'destroy'])->name('admin.projects.destroy');
        Route::get('/news', [AdminNewsController::class, 'index'])->name('admin.news');
        Route::post('/news', [AdminNewsController::class, 'store'])->name('admin.news.store');
        Route::delete('/news/{id}', [AdminNewsController::class, 'destroy'])->name('admin.news.destroy');
        Route::get('/contacts', [AdminContactsController::class, 'index'])->name('admin.contacts');
        Route::get('/settings', [AdminSettingsController::class, 'index'])->name('admin.settings');
        Route::post('/settings', [AdminSettingsController::class, 'update'])->name('admin.settings.update');
    });
});
