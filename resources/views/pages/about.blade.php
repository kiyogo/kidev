@extends('layouts.public')

@section('title', 'Về KIYODEV')

@section('content')
  <section class="section">
    <div class="container">
      <h1 class="page-title text-center" data-aos="fade-up">VỀ KIYODEV</h1>
      <p class="subtitle text-center" data-aos="fade-up">Đội ngũ công nghệ đồng hành cùng tăng trưởng doanh nghiệp bằng tư duy sản phẩm, kỹ thuật vững và thiết kế chỉn chu.</p>

      <div class="about-grid m-t-40">
        <div class="about-content" data-aos="fade-right">
          <h2 class="title">Đối tác công nghệ tin cậy cho doanh nghiệp đang tăng trưởng</h2>
          <p>Thành lập từ năm 2016, <strong>KIYODEV</strong> tập trung vào việc tạo ra những sản phẩm phần mềm chất lượng cao, giúp tối ưu quy trình nghiệp vụ và thúc đẩy tăng trưởng bền vững thông qua sức mạnh của công nghệ.</p>
          <p>Chúng tôi kết hợp giữa tư duy kinh doanh, thiết kế trải nghiệm và nền tảng kỹ thuật vững chắc để tạo ra sản phẩm có thể vận hành tốt hôm nay và còn mở rộng được về sau.</p>
        </div>

        <div class="about-image" data-aos="fade-left">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" alt="Đội ngũ KIYODEV">
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container about-grid">
      <div class="about-content" data-aos="fade-right">
        <h2 class="title">Từ 2016 đến nay, chúng tôi giữ một triết lý rất rõ</h2>
        <p>Không làm website chỉ để có mặt trên Internet. Mỗi dự án cần giải quyết một bài toán cụ thể: làm thương hiệu rõ hơn, tăng lượng liên hệ, tăng đơn hàng hoặc giảm chi phí vận hành.</p>
        <p>KIYODEV ưu tiên giải pháp cân bằng giữa tốc độ triển khai, tính ổn định, khả năng bảo trì và hiệu quả kinh doanh thực tế.</p>
      </div>

      <div class="about-image" data-aos="fade-left">
        <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80" alt="Quy trình của KIYODEV">
      </div>
    </div>
  </section>

  <section class="section stats-section">
    <div class="container">
      <div class="grid grid-4">
        @foreach($stats as $stat)
          <div class="stat-card">
            <div class="stat-num">{{ $stat['value'] }}</div>
            <div class="stat-text">{{ $stat['label'] }}</div>
          </div>
        @endforeach
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-heading">
        <div>
          <span class="section-kicker">GIÁ TRỊ CỐT LÕI</span>
          <h2 class="section-title">Cách chúng tôi tiếp cận mỗi dự án</h2>
        </div>
      </div>

      <div class="grid grid-3">
        @foreach($values as $value)
          <article class="feature-card">
            <div class="feature-icon"><i class="fa-solid fa-star"></i></div>
            <h3>{{ $value['title'] }}</h3>
            <p>{{ $value['description'] }}</p>
          </article>
        @endforeach
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-heading">
        <div>
          <span class="section-kicker">QUY TRÌNH</span>
          <h2 class="section-title">Chúng tôi làm việc rõ ràng ngay từ đầu</h2>
        </div>
      </div>

      <div class="grid grid-4 process-grid">
        @foreach($steps as $step)
          <article class="process-card">
            <div class="step-num">{{ $step['number'] }}</div>
            <h3>{{ $step['title'] }}</h3>
            <p>{{ $step['description'] }}</p>
          </article>
        @endforeach
      </div>
    </div>
  </section>
@endsection
