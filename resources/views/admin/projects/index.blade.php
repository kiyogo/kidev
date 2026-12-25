@extends('layouts.admin')

@section('title', 'Dự án tiêu biểu')
@section('page-title', 'Dự án tiêu biểu')
@section('page-subtitle', 'Quản lý danh sách dự án ở trang chủ và trang dự án')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
      $current = $selected ?? [
          'id' => '',
          'title' => '',
          'slug' => '',
          'image' => '',
          'description' => '',
          'long_description' => '',
          'tags' => [],
          'features' => [],
      ];
  @endphp

  <div class="admin-grid">
    <section class="panel list-panel">
      <div class="panel-head">
        <div>
          <h2>Danh sách dự án</h2>
          <p>Trang chi tiết sẽ hiển thị tại đường dẫn `/projects/slug`.</p>
        </div>
        <div class="actions">
          <a href="{{ route('admin.projects') }}" class="btn">Thêm dự án</a>
        </div>
      </div>

      <div class="list">
        @forelse($items as $item)
          <a href="{{ route('admin.projects', ['id' => $item['id']]) }}" class="list-item @if((int) ($current['id'] ?? 0) === (int) $item['id']) active @endif">
            <div class="thumb" @if(!empty($item['image'])) style="background-image: url('{{ $media($item['image']) }}')" @endif></div>
            <div class="meta">
              <strong>{{ $item['title'] }}</strong>
              <span>{{ $item['slug'] }}</span>
            </div>
          </a>
        @empty
          <p class="muted">Chưa có dự án nào.</p>
        @endforelse
      </div>
    </section>

    <section class="panel editor-panel">
      <div class="panel-head">
        <div>
          <h2>{{ !empty($current['id']) ? 'Cập nhật dự án' : 'Tạo dự án mới' }}</h2>
          <p>Mô tả chi tiết hỗ trợ HTML. Tính năng nhập mỗi dòng một mục.</p>
        </div>
        <div class="actions">
          @if(!empty($current['id']))
            <button class="btn danger" type="submit" form="project-form" formaction="{{ route('admin.projects.destroy', $current['id']) }}" formmethod="post" name="_method" value="DELETE" formnovalidate onclick="return confirm('Xóa dự án này?')">Xóa</button>
          @endif
          <button class="btn primary" type="submit" form="project-form">Lưu</button>
        </div>
      </div>

      <form id="project-form" action="{{ route('admin.projects.store') }}" method="post" enctype="multipart/form-data">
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

          <label class="field full">
            <span>Tags</span>
            <input type="text" name="tags" value="{{ old('tags', implode(', ', $current['tags'] ?? [])) }}" placeholder="php, dashboard, enterprise">
          </label>

          <label class="field full">
            <span>Mô tả ngắn</span>
            <textarea name="description" rows="4">{{ old('description', $current['description']) }}</textarea>
          </label>

          <label class="field full">
            <span>Mô tả chi tiết</span>
            <textarea name="long_description" rows="10">{{ old('long_description', $current['long_description']) }}</textarea>
          </label>

          <label class="field full">
            <span>Tính năng mỗi dòng một mục</span>
            <textarea name="features" rows="6">{{ old('features', implode(PHP_EOL, $current['features'] ?? [])) }}</textarea>
          </label>

          <div class="field full">
            <span>Ảnh đại diện</span>
            <input type="hidden" name="existing_image" value="{{ old('existing_image', $current['image']) }}">
            <div class="upload-row">
              <div class="thumb large" id="project-cover-preview" @if(!empty($current['image'])) style="background-image: url('{{ $media($current['image']) }}')" @endif></div>
              <input type="file" name="image" accept="image/*" data-preview-input data-preview-target="#project-cover-preview">
            </div>
          </div>
        </div>
      </form>
    </section>
  </div>
@endsection
