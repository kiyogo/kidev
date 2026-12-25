@extends('layouts.public')

@section('title', 'Mẫu Giao Diện')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
  @endphp

  <section class="section">
    <div class="interface-content">
      <div class="container lg-container">
        <div class="interface-layout">
          <aside class="cat-sidebar fade-up">
            <div class="sidebar-box">
              <h3>Danh mục</h3>
              <div class="cat-list">
                <a href="{{ route('interfaces.index', array_filter(['q' => $search, 'sort' => $sort])) }}" class="cat-item @if($activeTag === '') active @endif">Tất cả giao diện</a>
                @foreach($allTags as $tag)
                  <a href="{{ route('interfaces.index', array_filter(['tag' => $tag, 'q' => $search, 'sort' => $sort])) }}" class="cat-item @if($activeTag === $tag) active @endif">{{ $tag }}</a>
                @endforeach
              </div>
            </div>
          </aside>

          <div class="interface-main">
            <div class="top-search-bar fade-up">
              <h1 class="page-title text-center">KHO GIAO DIỆN BÀN GIAO</h1>
              <p class="subtitle text-center">Chọn nhanh mẫu phù hợp với lĩnh vực, ngân sách và mục tiêu để rút ngắn đáng kể thời gian triển khai.</p>

              <form action="{{ route('interfaces.index') }}" method="get" class="search-and-sort">
                @if($activeTag !== '')
                  <input type="hidden" name="tag" value="{{ $activeTag }}">
                @endif
                <div class="search-input">
                  <i class="fas fa-magnifying-glass"></i>
                  <input type="text" name="q" value="{{ $search }}" placeholder="Tìm mẫu giao diện...">
                </div>
                <select name="sort" class="sort-options">
                  <option value="" @selected($sort === '')>Mới nhất</option>
                  <option value="title_asc" @selected($sort === 'title_asc')>Tên A-Z</option>
                  <option value="price_asc" @selected($sort === 'price_asc')>Giá thấp đến cao</option>
                  <option value="price_desc" @selected($sort === 'price_desc')>Giá cao đến thấp</option>
                </select>
                <button type="submit" class="btn-view-all">Lọc</button>
              </form>
            </div>

            @if(count($interfaces))
              <div class="items-grid">
                @foreach($interfaces as $interface)
                  <article class="interface-card hover-scale">
                    <div class="interface-img">
                      <img src="{{ $media($interface['image'] ?? '') }}" alt="{{ $interface['title'] }}">
                      <div class="overlay">
                        <span>Xem chi tiết</span>
                      </div>
                    </div>
                    <div class="interface-info">
                      <h3>{{ $interface['title'] }}</h3>
                      <p>{{ \Illuminate\Support\Str::limit(strip_tags((string) ($interface['description'] ?? '')), 140) }}</p>
                      <div class="i-tags">
                        @foreach(array_slice($interface['tags'] ?? [], 0, 4) as $tag)
                          <span class="tag">{{ $tag }}</span>
                        @endforeach
                      </div>
                      <div class="interface-footer">
                        <div class="i-price">
                          <span class="price-current">{{ number_format((int) ($interface['price'] ?? 0), 0, ',', '.') }}đ</span>
                          @if(!empty($interface['price_original']))
                            <span class="price-old">{{ number_format((int) $interface['price_original'], 0, ',', '.') }}đ</span>
                          @endif
                        </div>
                        <a href="{{ route('interfaces.show', $interface['slug']) }}" class="btn-view">Xem mẫu <i class="fas fa-chevron-right"></i></a>
                      </div>
                    </div>
                  </article>
                @endforeach
              </div>
            @else
              <div class="no-results fade-up">
                <p>Không tìm thấy mẫu giao diện phù hợp.</p>
              </div>
            @endif
          </div>
        </div>

        <section class="cta-section">
          <div class="container">
            <div class="cta-wrapper">
              <div class="cta-content">
                <h2>Cần thiết kế riêng theo thương hiệu?</h2>
                <p>Chúng tôi có thể tinh chỉnh giao diện hoặc thiết kế mới hoàn toàn để phù hợp chính xác với doanh nghiệp của bạn.</p>
              </div>
              <a href="{{ route('contact') }}" class="cta-button">Nhận tư vấn ngay</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>
@endsection
