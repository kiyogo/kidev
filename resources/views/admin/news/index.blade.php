@extends('layouts.admin')

@section('title', 'Tin tức mới nhất')
@section('page-title', 'Tin tức mới nhất')
@section('page-subtitle', 'Quản lý bài viết và đường dẫn `/blog/slug`')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
      $current = $selected ?? [
          'id' => '',
          'title' => '',
          'slug' => '',
          'image' => '',
          'date' => now()->format('Y-m-d'),
          'description' => '',
      ];
  @endphp

  <div class="admin-grid">
    <section class="panel list-panel">
      <div class="panel-head">
        <div>
          <h2>Danh sách bài viết</h2>
          <p>Trang chi tiết sẽ hiển thị tại đường dẫn `/blog/slug`.</p>
        </div>
        <div class="actions">
          <a href="{{ route('admin.news') }}" class="btn">Thêm bài viết</a>
        </div>
      </div>

      <div class="list">
        @forelse($items as $item)
          <a href="{{ route('admin.news', ['id' => $item['id']]) }}" class="list-item @if((int) ($current['id'] ?? 0) === (int) $item['id']) active @endif">
            <div class="thumb" @if(!empty($item['image'])) style="background-image: url('{{ $media($item['image']) }}')" @endif></div>
            <div class="meta">
              <strong>{{ $item['title'] }}</strong>
              <span>{{ $item['slug'] }}</span>
            </div>
          </a>
        @empty
          <p class="muted">Chưa có bài viết nào.</p>
        @endforelse
      </div>
    </section>

    <section class="panel editor-panel">
      <div class="panel-head">
        <div>
          <h2>{{ !empty($current['id']) ? 'Cập nhật bài viết' : 'Tạo bài viết mới' }}</h2>
          <p>Nội dung hỗ trợ HTML, phù hợp với các bài mô tả dài hoặc format cơ bản.</p>
        </div>
        <div class="actions">
          @if(!empty($current['id']))
            <button class="btn danger" type="submit" form="news-form" formaction="{{ route('admin.news.destroy', $current['id']) }}" formmethod="post" name="_method" value="DELETE" formnovalidate onclick="return confirm('Xóa bài viết này?')">Xóa</button>
          @endif
          <button class="btn primary" type="submit" form="news-form">Lưu</button>
        </div>
      </div>

      <form id="news-form" action="{{ route('admin.news.store') }}" method="post" enctype="multipart/form-data">
        @csrf
        <input type="hidden" name="id" value="{{ $current['id'] }}">

        <div class="form-grid">
          <label class="field">
            <span>Tiêu đề</span>
            <input type="text" name="title" value="{{ old('title', $current['title']) }}" required>
          </label>

          <label class="field">
            <span>Slug</span>
            <input type="text" name="slug" value="{{ old('slug', $current['slug']) }}">
          </label>

          <label class="field">
            <span>Ngày đăng</span>
            <input type="date" name="date" value="{{ old('date', $current['date']) }}">
          </label>

          <div class="field full">
            <span>Ảnh bài viết</span>
            <input type="hidden" name="existing_image" value="{{ old('existing_image', $current['image']) }}">
            <div class="upload-row">
              <div class="thumb large" id="news-cover-preview" @if(!empty($current['image'])) style="background-image: url('{{ $media($current['image']) }}')" @endif></div>
              <input type="file" name="image" accept="image/*" data-preview-input data-preview-target="#news-cover-preview">
            </div>
          </div>

          <label class="field full">
            <span>Nội dung</span>
            <textarea name="description" rows="12">{{ old('description', $current['description']) }}</textarea>
          </label>
        </div>
      </form>
    </section>
  </div>
@endsection
