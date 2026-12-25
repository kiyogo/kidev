@extends('layouts.public')

@section('title', 'Liên Hệ')

@section('content')
  <section class="section">
    <div class="container">
      <h1 class="page-title text-center" data-aos="fade-up">LIÊN HỆ VỚI CHÚNG TÔI</h1>
      <p class="subtitle text-center" data-aos="fade-up">Cùng trao đổi về website hoặc sản phẩm số bạn đang muốn xây dựng. KIYODEV sẽ phản hồi với hướng tư vấn phù hợp nhất.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="contact-wrap" data-aos="fade-up" data-aos-delay="100">
        @include('partials.contact-form')
      </div>

      <div class="grid grid-3 m-t-40">
        <div class="feature-card">
          <div class="feature-icon"><i class="fas fa-envelope"></i></div>
          <h3>Email</h3>
          <p>{{ $contactInfo['email'] }}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon"><i class="fas fa-phone"></i></div>
          <h3>Điện thoại</h3>
          <p>{{ $contactInfo['phone'] }}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon"><i class="fas fa-location-dot"></i></div>
          <h3>Địa chỉ</h3>
          <p>{{ $contactInfo['address'] }}</p>
        </div>
      </div>
    </div>
  </section>
@endsection
