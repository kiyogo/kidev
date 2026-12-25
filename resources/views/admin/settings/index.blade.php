@extends('layouts.admin')

@section('title', 'Cài đặt')
@section('page-title', 'Cài đặt')
@section('page-subtitle', 'Quản lý logo, favicon, logo chia sẻ và đối tác của chúng tôi')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
      $siteSettings = $siteSettings ?? [];
  @endphp

  <form action="{{ route('admin.settings.update') }}" method="post" enctype="multipart/form-data" class="settings-stack">
    @csrf

    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Thông tin cơ bản</h2>
          <p>Cập nhật tên website và các tài nguyên hình ảnh dùng cho public site.</p>
        </div>
        <div class="actions">
          <button class="btn primary" type="submit">Lưu cài đặt</button>
        </div>
      </div>

      <div class="field">
        <span>Tên website</span>
        <input type="text" name="site_name" value="{{ old('site_name', $siteSettings['site_name'] ?? 'KIYODEV') }}">
      </div>

      <div class="settings-media-grid" style="margin-top: 14px;">
        <div class="settings-media-card">
          <label>Logo</label>
          <input type="hidden" name="existing_logo" value="{{ old('existing_logo', $siteSettings['logo'] ?? '') }}">
          <div class="settings-preview" id="logo-preview" @if(!empty($siteSettings['logo'])) style="background-image: url('{{ $media($siteSettings['logo']) }}')" @endif></div>
          <input class="file-inline" type="file" name="logo" accept="image/*" data-preview-input data-preview-target="#logo-preview">
        </div>

        <div class="settings-media-card">
          <label>Favicon</label>
          <input type="hidden" name="existing_favicon" value="{{ old('existing_favicon', $siteSettings['favicon'] ?? '') }}">
          <div class="settings-preview settings-preview-small" id="favicon-preview" @if(!empty($siteSettings['favicon'])) style="background-image: url('{{ $media($siteSettings['favicon']) }}')" @endif></div>
          <input class="file-inline" type="file" name="favicon" accept="image/*" data-preview-input data-preview-target="#favicon-preview">
        </div>

        <div class="settings-media-card">
          <label>Logo chia sẻ</label>
          <input type="hidden" name="existing_share_logo" value="{{ old('existing_share_logo', $siteSettings['share_logo'] ?? '') }}">
          <div class="settings-preview" id="share-logo-preview" @if(!empty($siteSettings['share_logo'])) style="background-image: url('{{ $media($siteSettings['share_logo']) }}')" @endif></div>
          <input class="file-inline" type="file" name="share_logo" accept="image/*" data-preview-input data-preview-target="#share-logo-preview">
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Đối tác của chúng tôi</h2>
          <p>Thêm hoặc xóa logo đối tác sẽ hiển thị ngoài public site.</p>
        </div>
      </div>

      <div class="field">
        <span>Tải thêm logo đối tác</span>
        <input class="file-inline" type="file" name="partners[]" accept="image/*" multiple>
      </div>

      <div class="settings-partners-grid" style="margin-top: 14px;">
        @foreach($siteSettings['partners'] ?? [] as $partner)
          <div class="settings-partner-card">
            <input type="hidden" name="existing_partners[]" value="{{ $partner['image'] }}">
            <div class="settings-partner-image" @if(!empty($partner['image'])) style="background-image: url('{{ $media($partner['image']) }}')" @endif></div>
            <button class="btn danger" type="button" data-remove-closest=".settings-partner-card">Xóa</button>
          </div>
        @endforeach
      </div>
    </section>
  </form>
@endsection
