@extends('layouts.public')

@section('title', $article['title'] . ' | Tin tức')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
  @endphp

  <section class="section">
    <div class="container lg-container">
      <h1 class="page-title text-center">{{ $article['title'] }}</h1>
      <p class="subtitle text-center">Ngày đăng {{ \Carbon\Carbon::parse($article['date'])->format('d/m/Y') }}</p>

      <div class="detail-main-layout m-t-40">
        <article class="detailed-info">
          <div class="featured-preview">
            <img src="{{ $media($article['image'] ?? '') }}" alt="{{ $article['title'] }}" class="main-image">
          </div>

          <div class="product-full-description m-t-40">
            {!! $article['description'] !!}
          </div>
        </article>

        <aside class="detail-sidebar">
          <div class="sticky-card">
            <div class="status-badge"><i class="fas fa-circle"></i> Tin tức mới nhất</div>
            <h2 class="sidebar-title">Bài viết liên quan</h2>
            <div class="docs-files">
              @foreach($relatedArticles as $related)
                <div class="file-item-wrapper">
                  <div class="file-item">
                    <i class="fas fa-newspaper"></i>
                    <span>{{ $related['title'] }}</span>
                  </div>
                  <a href="{{ route('blog.show', $related['slug']) }}" class="btn-download-docs">
                    <i class="fas fa-arrow-right"></i> Xem bài
                  </a>
                </div>
              @endforeach
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
@endsection
