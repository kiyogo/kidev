@extends('layouts.public')

@section('title', 'Dự Án')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
  @endphp

  <section class="section bg-light">
    <div class="container">
      <h1 class="page-title text-center" data-aos="fade-up">DANH SÁCH DỰ ÁN TIÊU BIỂU</h1>
      <p class="subtitle text-center" data-aos="fade-up">Khám phá các giải pháp công nghệ chúng tôi đã triển khai cho doanh nghiệp.</p>

      <div class="projects-grid">
        @forelse($projects as $project)
          <article class="project-card" data-aos="fade-up" data-aos-delay="{{ $loop->index * 50 }}">
            <div class="project-media">
              <img src="{{ $media($project['image'] ?? '') }}" alt="{{ $project['title'] }}">
            </div>
            <div class="project-details">
              <div class="tags">
                @foreach($project['tags'] ?? [] as $tag)
                  <span class="tag">{{ $tag }}</span>
                @endforeach
              </div>
              <h3>{{ $project['title'] }}</h3>
              <p class="short-desc">{{ $project['description'] }}</p>
              <a href="{{ route('projects.show', $project['slug']) }}" class="link-detail">Xem chi tiết <i class="fas fa-arrow-right"></i></a>
            </div>
          </article>
        @empty
          <div class="empty-state">
            <p>Chưa có dự án nào được công bố.</p>
          </div>
        @endforelse
      </div>
    </div>
  </section>
@endsection
