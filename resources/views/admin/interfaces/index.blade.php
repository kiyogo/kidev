@extends('layouts.admin')

@section('title', 'Thư viện mẫu')
@section('page-title', 'Thư viện mẫu')
@section('page-subtitle', 'Quản lý item, tag, mô tả sản phẩm và tài liệu')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
      $current = $selected ?? [
          'id' => '',
          'title' => '',
          'slug' => '',
          'price' => 0,
          'price_original' => 0,
          'image' => '',
          'images' => [],
          'tags' => [],
          'description' => '',
          'docs_files' => [],
      ];
  @endphp

  <div class="admin-grid">
    <section class="panel list-panel">
      <div class="panel-head">
        <div>
          <h2>Thư viện mẫu</h2>
          <p>Quản lý item, tag, mô tả sản phẩm và tài liệu.</p>
        </div>
        <div class="actions">
          <a href="{{ route('admin.interfaces') }}" class="btn">Thêm mẫu</a>
        </div>
      </div>

      <div class="list">
        @forelse($items as $item)
          <a href="{{ route('admin.interfaces', ['id' => $item['id']]) }}" class="list-item @if((int) ($current['id'] ?? 0) === (int) $item['id']) active @endif">
            <div class="thumb" @if(!empty($item['image'])) style="background-image: url('{{ $media($item['image']) }}')" @endif></div>
            <div class="meta">
              <strong>{{ $item['title'] }}</strong>
              <span>{{ $item['slug'] }}</span>
            </div>
          </a>
        @empty
          <p class="muted">Chưa có mẫu giao diện nào.</p>
        @endforelse
      </div>
    </section>

    <section class="panel editor-panel">
      <div class="panel-head">
        <div>
          <h2>{{ !empty($current['id']) ? 'Cập nhật mẫu' : 'Tạo mẫu mới' }}</h2>
          <p>Chỉnh sửa thông tin hiển thị ở Thư viện mẫu và trang chi tiết.</p>
        </div>
        <div class="actions">
          @if(!empty($current['id']))
            <button class="btn danger" type="submit" form="interface-form" formaction="{{ route('admin.interfaces.destroy', $current['id']) }}" formmethod="post" name="_method" value="DELETE" formnovalidate onclick="return confirm('Xóa mẫu này?')">Xóa</button>
          @endif
          <button class="btn primary" type="submit" form="interface-form">Lưu</button>
        </div>
      </div>

      <form id="interface-form" action="{{ route('admin.interfaces.store') }}" method="post" enctype="multipart/form-data">
        @csrf
        <input type="hidden" name="id" value="{{ $current['id'] }}">

        <div class="form-grid">
          <label class="field">
            <span>Tiêu đề</span>
            <input type="text" name="title" value="{{ old('title', $current['title']) }}" required>
          </label>

          <label class="field">
            <span>Slug</span>
            <input type="text" name="slug" value="{{ old('slug', $current['slug']) }}" placeholder="tu-dong-neu-de-trong">
          </label>

          <label class="field">
            <span>Giá bán</span>
            <input type="number" min="0" name="price" value="{{ old('price', $current['price']) }}">
          </label>

          <label class="field">
            <span>Giá gốc</span>
            <input type="number" min="0" name="price_original" value="{{ old('price_original', $current['price_original']) }}">
          </label>

          <label class="field full">
            <span>Tags</span>
            <input type="text" name="tags" value="{{ old('tags', implode(', ', $current['tags'] ?? [])) }}" placeholder="web, admin, saas">
          </label>

          <div class="field full">
            <span>Ảnh đại diện</span>
            <input type="hidden" name="existing_image" value="{{ old('existing_image', $current['image']) }}">
            <div class="upload-row">
              <div class="thumb large" id="interface-cover-preview" @if(!empty($current['image'])) style="background-image: url('{{ $media($current['image']) }}')" @endif></div>
              <input type="file" name="image" accept="image/*" data-preview-input data-preview-target="#interface-cover-preview">
            </div>
          </div>

          <div class="field full">
            <span>Thư viện ảnh</span>
            <input type="file" name="gallery_images[]" accept="image/*" multiple>
            <div class="gallery">
              @foreach($current['images'] ?? [] as $image)
                <div class="gallery-item">
                  <input type="hidden" name="existing_images[]" value="{{ $image['url'] }}">
                  <div class="thumb" @if(!empty($image['url'])) style="background-image: url('{{ $media($image['url']) }}')" @endif></div>
                  <button class="mini danger" type="button" data-remove-closest=".gallery-item">Xóa</button>
                </div>
              @endforeach
            </div>
          </div>

          <label class="field full">
            <span>Mô tả sản phẩm</span>
            <textarea name="description" rows="12">{{ old('description', $current['description']) }}</textarea>
          </label>

          <div class="field full">
            <span>Tài liệu</span>
            <input type="file" name="docs_files[]" multiple>
            <div class="doc-list">
              @foreach($current['docs_files'] ?? [] as $doc)
                <div class="doc-item">
                  <input type="hidden" name="existing_docs[]" value="{{ $doc['url'] }}">
                  <span>{{ $doc['name'] ?? basename($doc['url']) }}</span>
                  <button class="mini danger" type="button" data-remove-closest=".doc-item">Xóa</button>
                </div>
              @endforeach
            </div>
          </div>
        </div>
      </form>
    </section>
  </div>
@endsection
