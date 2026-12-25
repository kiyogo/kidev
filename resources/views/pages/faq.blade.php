@extends('layouts.public')

@section('title', 'FAQ')

@section('content')
  <section class="page-hero center">
    <div class="container">
      <div class="page-hero-card">
        <span class="section-kicker">FAQ</span>
        <h1>Những câu hỏi thường gặp trước khi bắt đầu dự án</h1>
        <p>Tổng hợp các thắc mắc phổ biến về timeline, nội dung, SEO, quản trị và bảo trì sau bàn giao.</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="faq-list">
        @foreach($faqs as $faq)
          <article class="faq-card">
            <h3>{{ $faq['question'] }}</h3>
            <div class="faq-answer">{{ $faq['answer'] }}</div>
          </article>
        @endforeach
      </div>
    </div>
  </section>
@endsection
