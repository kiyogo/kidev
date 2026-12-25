@extends('layouts.public')

@section('title', 'Quy Trình Làm Việc')

@section('content')
  <section class="section bg-light">
    <div class="container">
      <h1 class="page-title text-center" data-aos="fade-up">QUY TRÌNH PHÁT TRIỂN PHẦN MỀM THUẨN AGILE</h1>
      <p class="subtitle text-center" data-aos="fade-up">Tại KIYODEV, chúng tôi không ngừng cải tiến các phương pháp làm việc để hệ thống ra đời không chỉ nhanh mà còn cực kỳ ổn định.</p>
    </div>
  </section>

  <section class="section">
    <div class="container process-timeline">
      @foreach($steps as $step)
        <article class="timeline-item" data-aos="fade-up">
          <div class="timeline-icon">{{ $step['number'] }}</div>
          <div class="timeline-connector"></div>
          <div class="timeline-content">
            <h3>{{ $step['title'] }}</h3>
            <p>{{ $step['description'] }}</p>
            <ul class="process-list">
              @foreach($step['bullets'] as $bullet)
                <li><i class="fas fa-check"></i> {{ $bullet }}</li>
              @endforeach
            </ul>
          </div>
        </article>
      @endforeach
    </div>
  </section>
@endsection
