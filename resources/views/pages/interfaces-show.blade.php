@extends('layouts.public')

@section('title', $interface['title'] . ' | Mẫu giao diện')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
      $gallery = array_values(array_filter($interface['images'] ?? [], static fn ($item) => !empty($item['url'] ?? null)));
      $docs = array_values(array_filter($interface['docs_files'] ?? [], static fn ($item) => !empty($item['url'] ?? null)));
      $allImages = [];
      if (!empty($interface['image'])) {
          $allImages[] = ['url' => $interface['image'], 'name' => $interface['title']];
      }
      $allImages = array_merge($allImages, $gallery);
  @endphp

  <section class="interface-detail-section">
    <div class="container lg-container">
      <div class="detail-main-layout">
        <div class="product-gallery-container">
          <div class="product-gallery">
            <div class="featured-preview">
              <div class="gallery-slider">
                @foreach($allImages as $image)
                  <div class="slide-item">
                    <img src="{{ $media($image['url']) }}" alt="{{ $image['name'] ?? $interface['title'] }}" class="main-image">
                  </div>
                @endforeach
              </div>
            </div>
          </div>

          <div class="gallery-footer">
            <div class="action-bar">
              <a href="{{ route('contact') }}" class="btn-demo-action" target="_blank">
                <i class="fas fa-eye"></i> XEM DEMO THỰC TẾ
              </a>
              <div class="social-share">
                <span class="s-title">Chia sẻ:</span>
                <div class="s-icons">
                  <a href="#" class="s-link"><i class="fab fa-facebook-f"></i></a>
                  <a href="#" class="s-link"><i class="fab fa-twitter"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside class="detail-sidebar fade-up">
          <div class="sticky-card">
            <div class="status-badge"><i class="fas fa-circle"></i> Sẵn sàng bàn giao</div>
            <h2 class="sidebar-title">{{ $interface['title'] }}</h2>
            @if(!empty($interface['tags'][0]))
              <div class="cat-label">{{ $interface['tags'][0] }}</div>
            @endif

            @if(!empty($interface['price']))
              <div class="price-box">
                @if(!empty($interface['price_original']))
                  <div class="price-original">{{ number_format((int) $interface['price_original'], 0, ',', '.') }}đ</div>
                @endif
                <div class="price-now">
                  {{ number_format((int) $interface['price'], 0, ',', '.') }}đ
                  @if(!empty($interface['discount']))
                    <span class="discount">-{{ (int) $interface['discount'] }}%</span>
                  @endif
                </div>
              </div>
            @endif

            <div class="benefit-list">
              <div class="benefit"><i class="fas fa-check"></i> Mã nguồn chính chủ</div>
              <div class="benefit"><i class="fas fa-check"></i> Hỗ trợ cài đặt free</div>
              <div class="benefit"><i class="fas fa-check"></i> Bảo hành kỹ thuật</div>
            </div>

            <a href="{{ route('contact') }}" class="buy-button">MUA NGAY BẢN QUYỀN</a>
            <div class="sidebar-contact">Cần hỗ trợ? <a href="{{ route('contact') }}">Liên hệ KIYODEV</a></div>
          </div>
        </aside>
      </div>

      <div class="detailed-info fade-up" data-tab-group>
        <div class="info-tabs">
          <button type="button" class="tab-btn active" data-tab-target="overview">Mô tả</button>
          <button type="button" class="tab-btn" data-tab-target="gallery">Thư viện ảnh</button>
          <button type="button" class="tab-btn" data-tab-target="docs">Tài liệu</button>
        </div>

        <div class="tab-body">
          <div class="tab-content transition-in active" data-tab-panel="overview">
            <div class="product-full-description">{!! $interface['description'] !!}</div>
            <div class="highlights">
              @foreach($interface['tags'] ?? [] as $tag)
                <div class="benefit"><i class="fas fa-check"></i> {{ $tag }}</div>
              @endforeach
            </div>
          </div>

          <div class="tab-content transition-in" data-tab-panel="gallery">
            <div class="docs-files">
              @forelse($gallery as $image)
                <div class="file-item-wrapper">
                  <div class="file-item">
                    <i class="fas fa-image"></i>
                    <span>{{ $image['name'] ?? basename($image['url']) }}</span>
                  </div>
                  <a href="{{ $media($image['url']) }}" target="_blank" rel="noreferrer" class="btn-download-docs">
                    <i class="fas fa-eye"></i> Xem ảnh
                  </a>
                </div>
              @empty
                <div class="no-docs-message">Chưa có ảnh thư viện bổ sung.</div>
              @endforelse
            </div>
          </div>

          <div class="tab-content transition-in" data-tab-panel="docs">
            <div class="docs-files">
              @forelse($docs as $doc)
                <div class="file-item-wrapper">
                  <div class="file-item">
                    <i class="fas fa-file-pdf"></i>
                    <span>{{ $doc['name'] ?? basename($doc['url']) }}</span>
                  </div>
                  <a href="{{ $media($doc['url']) }}" target="_blank" rel="noreferrer" class="btn-download-docs">
                    <i class="fas fa-download"></i> Tải tài liệu
                  </a>
                </div>
              @empty
                <div class="no-docs-message">Chưa có tài liệu đính kèm.</div>
              @endforelse
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container">
      <div class="cta-wrapper">
        <div class="cta-content">
          <h2>Cần triển khai nhanh hoặc chỉnh sửa theo thương hiệu?</h2>
          <p>KIYODEV có thể tinh chỉnh gói giao diện này hoặc thiết kế mới hoàn toàn theo đúng định hướng của doanh nghiệp bạn.</p>
        </div>
        <a href="{{ route('contact') }}" class="cta-button">Liên hệ ngay</a>
      </div>
    </div>
  </section>
@endsection
