@extends('layouts.public')

@section('title', 'KIYODEV | Nâng tầm trải nghiệm kỹ thuật số')

@section('content')
  @php
      $media = static fn ($value) => \App\Support\Data\AppData::isRemoteUrl((string) $value) ? $value : asset((string) $value);
      $partners = array_values(array_filter($settings['partners'] ?? [], static fn ($partner) => !empty($partner['image'] ?? null)));
      $marqueePartners = count($partners) ? array_merge($partners, $partners) : [];
  @endphp

  <section class="hero">
    <div class="container hero-inner">
      <div class="hero-content" data-aos="fade-right">
        <div class="badge">🚀 Khởi tạo tương lai số</div>
        <h1 class="title">KIYODEV | NÂNG TẦM TRẢI NGHIỆM KỸ THUẬT SỐ</h1>
        <p class="slogan">Chúng tôi biến ý tưởng của bạn thành các giải pháp web và ứng dụng di động tối ưu, sáng tạo và đẳng cấp.</p>

        <div class="hero-actions">
          <a href="{{ route('contact') }}" class="btn-primary">Bắt đầu dự án</a>
          <a href="#projects" class="btn-secondary">Xem dự án</a>
        </div>
      </div>

      <div class="hero-image" data-aos="fade-left">
        <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tech Illustration">
      </div>
    </div>
  </section>

  <section class="section clients-section">
    <div class="container">
      <h2 class="section-title">ĐỐI TÁC CỦA CHÚNG TÔI</h2>

      <div class="marquee-wrap">
        @if(count($partners))
          <div class="marquee-track">
            @foreach($marqueePartners as $partner)
              <div class="client-logo-item">
                <img src="{{ $media($partner['image']) }}" alt="{{ $partner['name'] ?? 'Đối tác' }}">
              </div>
            @endforeach
          </div>
        @else
          <div class="placeholder-track">
            @for($i = 0; $i < 8; $i++)
              <div class="placeholder-item"></div>
            @endfor
          </div>
        @endif
      </div>
    </div>
  </section>

  <section id="about" class="section">
    <div class="container">
      <div class="about-grid">
        <div class="about-content" data-aos="fade-right">
          <h2 class="title">Về KIYODEV</h2>
          <p>Thành lập từ năm 2016, <strong>KIYODEV</strong> đã và đang là đối tác công nghệ tin cậy của hàng trăm doanh nghiệp trong và ngoài nước.</p>
          <p>Chúng tôi tập trung vào việc tạo ra những sản phẩm phần mềm chất lượng cao, giúp tối ưu hóa quy trình nghiệp vụ và thúc đẩy sự phát triển bền vững của khách hàng thông qua sức mạnh của công nghệ.</p>
          <div style="margin-top: 25px;">
            <a href="{{ route('about') }}" class="btn-view-all">Xem tất cả</a>
          </div>
        </div>

        <div class="about-image" data-aos="fade-left">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Về KIYODEV">
        </div>
      </div>
    </div>
  </section>

  <section class="section stats-section">
    <div class="container">
      <div class="grid grid-4">
        @foreach($stats as $index => $stat)
          <div class="stat-card" data-aos="fade-up" data-aos-delay="{{ ($index + 1) * 80 }}">
            <div class="stat-num">{{ $stat['value'] }}</div>
            <div class="stat-text">{{ $stat['label'] }}</div>
          </div>
        @endforeach
      </div>
    </div>
  </section>

  <section id="services" class="section bg-white">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">DỊCH VỤ</h2>
      <div class="grid grid-3">
        @foreach($services as $index => $service)
          <a href="{{ route('technology') }}" class="service-card hover-scale" data-aos="fade-up" data-aos-delay="{{ ($index + 1) * 100 }}">
            <div class="icon-wrap"><i class="fas {{ $service['icon'] }}"></i></div>
            <h3>{{ $service['title'] }}</h3>
            <p>{{ $service['description'] }}</p>
          </a>
        @endforeach
      </div>
    </div>
  </section>

  <section class="section bg-light">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">QUY TRÌNH LÀM VIỆC</h2>
      <div class="grid grid-4 process-grid">
        @foreach($steps as $index => $step)
          <div class="process-card" data-aos="fade-up" data-aos-delay="{{ ($index + 1) * 90 }}">
            <div class="step-num">{{ $step['number'] }}</div>
            <h3>{{ $step['title'] }}</h3>
            <p>{{ $step['description'] }}</p>
          </div>
        @endforeach
      </div>

      <div class="view-all-wrap" data-aos="fade-up">
        <a href="{{ route('procedure') }}" class="btn-view-all">Xem thêm</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 class="section-title text-center" data-aos="fade-up">BẢNG GIÁ DỊCH VỤ</h2>
      <p class="subtitle text-center" data-aos="fade-up">Giải pháp may đo theo ngân sách và quy mô doanh nghiệp của bạn.</p>

      <div class="pricing-grid grid grid-4">
        @foreach($pricingPlans as $plan)
          <div class="pricing-card @if($plan['featured']) featured @endif" data-aos="fade-up" data-aos-delay="{{ 100 + ($loop->index * 50) }}">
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
          </div>
        @endforeach
      </div>

      <div class="view-all-wrap" data-aos="fade-up">
        <a href="{{ route('pricing') }}" class="btn-view-all">Xem đầy đủ</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">MẪU GIAO DIỆN MỚI</h2>
      <div class="grid grid-4">
        @foreach($interfaces as $interface)
          <article class="interface-card hover-scale" data-aos="fade-up" data-aos-delay="{{ $loop->index * 100 }}">
            <div class="interface-img">
              <img src="{{ $media($interface['image'] ?? '') }}" alt="{{ $interface['title'] }}">
              <div class="overlay">
                <span>Xem chi tiết</span>
              </div>
            </div>
            <div class="interface-info">
              <h3>{{ $interface['title'] }}</h3>
              <p>{{ \Illuminate\Support\Str::limit(strip_tags((string) ($interface['description'] ?? '')), 120) }}</p>
              <div class="interface-footer">
                <span class="price">{{ number_format((int) ($interface['price'] ?? 0), 0, ',', '.') }}đ</span>
                <a href="{{ route('interfaces.show', $interface['slug']) }}" class="btn-view">Xem mẫu <i class="fas fa-chevron-right"></i></a>
              </div>
            </div>
          </article>
        @endforeach
      </div>

      <div class="view-all-wrap" data-aos="fade-up">
        <a href="{{ route('interfaces.index') }}" class="btn-view-all">Xem tất cả giao diện</a>
      </div>
    </div>
  </section>

  <section id="projects" class="section bg-light">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">DỰ ÁN TIÊU BIỂU</h2>
      <div class="grid grid-4">
        @foreach($projects as $project)
          <article class="project-card hover-scale" data-aos="fade-up" data-aos-delay="{{ $loop->index * 100 }}">
            <div class="project-img">
              <img src="{{ $media($project['image'] ?? '') }}" alt="{{ $project['title'] }}">
            </div>
            <div class="project-info">
              <h3>{{ $project['title'] }}</h3>
              <p>{{ $project['description'] }}</p>
              <div class="tech-tags">
                @foreach(array_slice($project['tags'] ?? [], 0, 3) as $tag)
                  <span class="tag">{{ $tag }}</span>
                @endforeach
              </div>
              <a href="{{ route('projects.show', $project['slug']) }}" class="btn-detail">Xem chi tiết <i class="fas fa-arrow-right"></i></a>
            </div>
          </article>
        @endforeach
      </div>

      <div class="view-all-wrap" data-aos="fade-up">
        <a href="{{ route('projects.index') }}" class="btn-view-all">Xem tất cả dự án</a>
      </div>
    </div>
  </section>

  <section id="technology" class="section bg-white">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">CÔNG NGHỆ & ĐIỂM NHẤN</h2>

      <div class="features-grid grid grid-3">
        @foreach($homeFeatures as $feature)
          <div data-aos="fade-up" data-aos-delay="{{ $loop->iteration * 100 }}">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="fas {{ $feature['icon'] }}"></i>
              </div>
              <h3>{{ $feature['title'] }}</h3>
              <p>{{ $feature['description'] }}</p>
            </div>
          </div>
        @endforeach
      </div>

      <h3 class="subsection-title" data-aos="fade-up">Hệ sinh thái công nghệ của KIYODEV</h3>
      <div class="tech-grid">
        @foreach($homeTechList as $index => $item)
          <div data-aos="zoom-in" data-aos-delay="{{ ($index % 5) * 50 }}">
            <div class="tech-item hover-scale">
              <i class="{{ $item['icon'] }}" style="color: {{ $item['color'] }}"></i>
              <span>{{ $item['name'] }}</span>
            </div>
          </div>
        @endforeach
      </div>

      <div class="view-all-wrap" data-aos="fade-up">
        <a href="{{ route('technology') }}" class="btn-view-all">Xem chi tiết hệ sinh thái</a>
      </div>
    </div>
  </section>

  <section class="section bg-light">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">KHÁCH HÀNG NÓI GÌ</h2>
      <div class="grid grid-3">
        @foreach($testimonials as $testimonial)
          <div class="testi-card" data-aos="fade-up" data-aos-delay="{{ $loop->iteration * 100 }}">
            <p class="review">"{{ $testimonial['text'] }}"</p>
            <div class="user-info">
              <img src="{{ $testimonial['avatar'] }}" alt="{{ $testimonial['name'] }}">
              <div>
                <h4>{{ $testimonial['name'] }}</h4>
                <span>{{ $testimonial['role'] }}</span>
              </div>
            </div>
          </div>
        @endforeach
      </div>

      <div class="view-all-wrap" data-aos="fade-up">
        <a href="{{ route('testimonials') }}" class="btn-view-all">Xem thêm</a>
      </div>
    </div>
  </section>

  <section id="blog" class="section bg-light">
    <div class="container">
      <h2 class="section-title">TIN TỨC MỚI NHẤT</h2>
      <div class="grid grid-3">
        @foreach($articles as $article)
          <article class="blog-card hover-scale" data-aos="fade-up" data-aos-delay="{{ $loop->index * 50 }}">
            <div class="blog-image">
              <img src="{{ $media($article['image'] ?? '') }}" alt="{{ $article['title'] }}">
            </div>
            <div class="blog-content">
              <div class="blog-date">{{ \Carbon\Carbon::parse($article['date'])->format('d/m/Y') }}</div>
              <h3>{{ $article['title'] }}</h3>
              <p>{{ \Illuminate\Support\Str::limit(strip_tags((string) ($article['description'] ?? '')), 150) }}</p>
              <a href="{{ route('blog.show', $article['slug']) }}" class="btn-detail">Xem chi tiết <i class="fas fa-arrow-right"></i></a>
            </div>
          </article>
        @endforeach
      </div>

      <div class="view-all-wrap" data-aos="fade-up">
        <a href="{{ route('blog.index') }}" class="btn-view-all">Xem tất cả tin tức</a>
      </div>
    </div>
  </section>

  <section id="contact" class="section">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">LIÊN HỆ VỚI CHÚNG TÔI</h2>
      <div class="contact-wrap" data-aos="fade-up" data-aos-delay="100">
        @include('partials.contact-form')
      </div>
    </div>
  </section>
@endsection
