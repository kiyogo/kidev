@extends('layouts.public')

@section('title', 'Bảng Giá Dịch Vụ')

@section('content')
  <section class="section">
    <div class="container">
      <h1 class="page-title text-center" data-aos="fade-up">BẢNG GIÁ DỊCH VỤ</h1>
      <p class="subtitle text-center" data-aos="fade-up">Giải pháp may đo theo ngân sách và quy mô doanh nghiệp của bạn.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="pricing-grid grid grid-4">
        @foreach($pricingPlans as $plan)
          <article class="pricing-card @if($plan['featured']) featured @endif">
            @if($plan['featured'])
              <div class="popular-tag">Phổ biến</div>
            @endif
            <div class="pricing-header">
              <i class="fas {{ $plan['icon'] }} plan-icon"></i>
              <h3>{{ $plan['name'] }}</h3>
              <p>{{ $plan['subtitle'] }}</p>
              <div class="price">
                <span class="currency">{{ $plan['prefix'] }}</span>
                <span class="amount">{{ $plan['price'] }}</span>
              </div>
            </div>
            <ul class="pricing-features">
              @foreach($plan['features'] as $feature)
                <li><i class="fas fa-check"></i> {{ $feature }}</li>
              @endforeach
            </ul>
            <a href="{{ $plan['cta'] === 'Xem mẫu giao diện' ? route('interfaces.index') : route('contact') }}" class="btn-pricing @if($plan['featured']) featured @endif">{{ $plan['cta'] }}</a>
          </article>
        @endforeach
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="content-card">
        <h2 class="section-title">CÂU HỎI THƯỜNG GẶP</h2>
        <div class="faq-list">
          @foreach(array_slice($faqs, 0, 4) as $faq)
            <article class="faq-card">
              <h3>{{ $faq['question'] }}</h3>
              <div class="faq-answer">{{ $faq['answer'] }}</div>
            </article>
          @endforeach
        </div>
      </div>
    </div>
  </section>
@endsection
