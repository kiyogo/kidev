@extends('layouts.public')

@section('title', 'Tin Tức')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
  @endphp

  <section id="blog" class="section bg-white">
    <div class="container">
      <h1 class="page-title text-center" data-aos="fade-up">TIN TỨC MỚI NHẤT</h1>
      <p class="subtitle text-center" data-aos="fade-up">Kiến thức thực chiến về thiết kế, phát triển và vận hành website giúp doanh nghiệp chuẩn bị tốt hơn trước khi đầu tư vào sản phẩm số mới.</p>

      <div class="grid grid-4">
        @forelse($articles as $article)
          <article class="blog-card hover-scale" data-aos="fade-up" data-aos-delay="{{ $loop->index * 50 }}">
            <div class="blog-image">
              <img src="{{ $media($article['image'] ?? '') }}" alt="{{ $article['title'] }}">
            </div>
            <div class="blog-content">
              <div class="blog-date">{{ \Carbon\Carbon::parse($article['date'])->format('d/m/Y') }}</div>
              <h3>{{ $article['title'] }}</h3>
              <p>{{ \Illuminate\Support\Str::limit(strip_tags((string) ($article['description'] ?? '')), 160) }}</p>
              <a href="{{ route('blog.show', $article['slug']) }}" class="btn-detail">Xem chi tiết <i class="fas fa-arrow-right"></i></a>
            </div>
          </article>
        @empty
          <div class="empty-state">
            <p>Chưa có bài viết nào được đăng.</p>
          </div>
        @endforelse
      </div>
    </div>
  </section>
@endsection
