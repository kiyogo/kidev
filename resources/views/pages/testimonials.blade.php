@extends('layouts.public')

@section('title', 'Khách Hàng & Đối Tác')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
      $partners = array_values(array_filter($settings['partners'] ?? [], static fn ($partner) => !empty($partner['image'] ?? null)));
  @endphp

  <section class="section">
    <div class="container">
      <h1 class="page-title text-center" data-aos="fade-up">HỆ SINH THÁI KHÁCH HÀNG & ĐỐI TÁC</h1>
      <p class="subtitle text-center" data-aos="fade-up">Hơn 500+ doanh nghiệp đã tin tưởng đồng hành cùng KIYODEV trên hành trình chuyển đổi số toàn diện. Sự thành công của họ chính là thước đo cho chất lượng dịch vụ của chúng tôi.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="review-grid m-t-50">
        @foreach($testimonials as $testimonial)
          <article class="review-card" data-aos="fade-up" data-aos-delay="{{ $loop->iteration * 100 }}">
            <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
            <p class="review-text">{{ $testimonial['text'] }}</p>
            <div class="client-info">
              <img src="{{ $testimonial['avatar'] }}" alt="{{ $testimonial['name'] }}">
              <div class="client-details">
                <h4>{{ $testimonial['name'] }}</h4>
                <span>{{ $testimonial['role'] }}</span>
              </div>
            </div>
          </article>
        @endforeach
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container partners-section">
      <h2 class="section-title">ĐỐI TÁC CỦA CHÚNG TÔI</h2>
      <div class="partners-grid">
        @forelse($partners as $partner)
          <div class="partner-logo">
            <img src="{{ $media($partner['image']) }}" alt="{{ $partner['name'] ?? 'Đối tác' }}">
          </div>
        @empty
          @for($i = 0; $i < 6; $i++)
            <div class="partner-logo"><span class="chip">Partner {{ $i + 1 }}</span></div>
          @endfor
        @endforelse
      </div>
    </div>
  </section>
@endsection
