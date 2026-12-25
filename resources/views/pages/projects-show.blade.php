@extends('layouts.public')

@section('title', $project['title'] . ' | Dự án')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
  @endphp

  <section class="section">
    <div class="container lg-container">
      <h1 class="page-title text-center">{{ $project['title'] }}</h1>
      <p class="subtitle text-center">{{ $project['description'] }}</p>

      <div class="detail-main-layout m-t-40">
        <div class="detailed-info">
          <div class="featured-preview">
            <img src="{{ $media($project['image'] ?? '') }}" alt="{{ $project['title'] }}" class="main-image">
          </div>

          <div class="product-full-description m-t-40">
            {!! $project['long_description'] ?: e($project['description']) !!}
          </div>

          @if(!empty($project['features']))
            <div class="benefit-list m-t-40">
              @foreach($project['features'] as $feature)
                <div class="benefit"><i class="fas fa-check"></i> {{ $feature }}</div>
              @endforeach
            </div>
          @endif
        </div>

        <aside class="detail-sidebar">
          <div class="sticky-card">
            <div class="status-badge"><i class="fas fa-circle"></i> Case study thực tế</div>
            <h2 class="sidebar-title">{{ $project['title'] }}</h2>
            <div class="cat-label">Custom solution</div>
            <div class="benefit-list">
              <div class="benefit"><i class="fas fa-check"></i> Ưu tiên hiệu năng và khả năng mở rộng</div>
              <div class="benefit"><i class="fas fa-check"></i> Thiết kế theo hành vi người dùng thực tế</div>
              <div class="benefit"><i class="fas fa-check"></i> Tối ưu quy trình vận hành</div>
            </div>
            <a href="{{ route('contact') }}" class="buy-button">Trao đổi dự án tương tự</a>
          </div>
        </aside>
      </div>
    </div>
  </section>
@endsection
