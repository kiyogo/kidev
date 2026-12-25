@extends('layouts.public')

@section('title', 'Công Nghệ')

@section('content')
  <section class="section">
    <div class="container">
      <h1 class="page-title text-center" data-aos="fade-up">CÔNG NGHỆ CHUYÊN SÂU</h1>
      <p class="subtitle text-center" data-aos="fade-up">Hệ sinh thái công nghệ toàn diện và hiện đại nhất trên thế giới đang được sử dụng ở KIYODEV.</p>
    </div>
  </section>

  <section class="section">
    <div class="container tech-sections m-t-40">
      @foreach($technologyGroups as $group)
        <article class="tech-category" data-aos="fade-up">
          <div class="category-header">
            <h2><i class="fas {{ $group['icon'] }}"></i> {{ $group['title'] }}</h2>
            <p>{{ $group['description'] }}</p>
          </div>

          <div class="tech-grid">
            @foreach($group['items'] as $item)
              <div class="tech-card">
                <i class="{{ $item['icon'] }}" style="color: {{ $item['accent'] }};"></i>
                <h4>{{ $item['name'] }}</h4>
                <p>{{ $item['description'] }}</p>
              </div>
            @endforeach
          </div>
        </article>
      @endforeach
    </div>
  </section>
@endsection
