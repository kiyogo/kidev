@php
    $logoUrl = !empty($settings['logo'])
        ? (\App\Support\Data\AppData::isRemoteUrl($settings['logo']) ? $settings['logo'] : asset($settings['logo']))
        : null;
    $faviconUrl = !empty($settings['favicon'])
        ? (\App\Support\Data\AppData::isRemoteUrl($settings['favicon']) ? $settings['favicon'] : asset($settings['favicon']))
        : asset('favicon.svg');
@endphp
<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'KIYODEV | Nâng tầm trải nghiệm kỹ thuật số')</title>
    <link rel="icon" type="image/svg+xml" href="{{ $faviconUrl }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css">
    <link rel="stylesheet" href="{{ asset('css/site.css') }}">
    @stack('head')
  </head>
  <body class="public-body @yield('body_class')">
    <div class="site-shell page-wrapper">
      <header class="site-header header" id="site-header">
        <div class="container header-inner">
          <a href="{{ route('home') }}" class="brand logo" aria-label="{{ $settings['site_name'] ?? 'KIYODEV' }}">
            @if($logoUrl)
              <img src="{{ $logoUrl }}" alt="{{ $settings['site_name'] ?? 'KIYODEV' }}">
            @else
              <span>{{ $settings['site_name'] ?? 'KIYODEV' }}</span>
            @endif
          </a>

          <nav class="site-nav menu" data-menu>
            <ul>
              <li><a href="{{ route('about') }}" @class(['active' => request()->routeIs('about')])>Về chúng tôi</a></li>
              <li><a href="{{ route('technology') }}" @class(['active' => request()->routeIs('technology')])>Dịch vụ</a></li>
              <li><a href="{{ route('interfaces.index') }}" @class(['active' => request()->routeIs('interfaces.*')])>Mẫu giao diện</a></li>
              <li><a href="{{ route('pricing') }}" @class(['active' => request()->routeIs('pricing')])>Bảng giá</a></li>
              <li><a href="{{ route('projects.index') }}" @class(['active' => request()->routeIs('projects.*')])>Dự án</a></li>
              <li><a href="{{ route('blog.index') }}" @class(['active' => request()->routeIs('blog.*')])>Tin tức</a></li>
              <li><a href="{{ route('contact') }}" @class(['active' => request()->routeIs('contact')])>Liên hệ</a></li>
            </ul>
          </nav>

          <div class="header-actions actions">
            <a href="{{ route('contact') }}" class="btn btn-primary btn-cta nav-cta">Tư vấn miễn phí</a>
            <button class="menu-toggle hamburger" type="button" data-menu-toggle aria-label="Mở menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <main class="main-layout @unless(request()->routeIs('home')) subpage-layout @endunless">
        <div class="container flash-wrap">
          @include('partials.flash')
        </div>
        @yield('content')
      </main>

      <footer class="site-footer footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="footer-brand footer-logo">
                @if($logoUrl)
                  <img src="{{ $logoUrl }}" alt="{{ $settings['site_name'] ?? 'KIYODEV' }}">
                @else
                  <span>{{ $settings['site_name'] ?? 'KIYODEV' }}</span>
                @endif
              </div>
              <p class="footer-text footer-desc">Đồng hành cùng doanh nghiệp trong kỷ nguyên chuyển đổi số bằng những giải pháp công nghệ tiên tiến nhất.</p>
            </div>

            <div class="footer-col">
              <h4>Dịch vụ</h4>
              <ul class="footer-links">
                <li><a href="{{ route('technology') }}">Web Development</a></li>
                <li><a href="{{ route('technology') }}">Mobile App</a></li>
                <li><a href="{{ route('technology') }}">E-commerce</a></li>
                <li><a href="{{ route('interfaces.index') }}">Mẫu giao diện</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Liên hệ</h4>
              <ul class="footer-links contact-info">
                <li><i class="fas fa-envelope"></i> {{ $contactInfo['email'] }}</li>
                <li><i class="fas fa-phone"></i> {{ $contactInfo['phone'] }}</li>
                <li><i class="fas fa-location-dot"></i> {{ $contactInfo['address'] }}</li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Mạng xã hội</h4>
              <div class="social-links">
                <a href="https://facebook.com" target="_blank" rel="noreferrer"><i class="fab fa-facebook-f"></i></a>
                <a href="https://github.com" target="_blank" rel="noreferrer"><i class="fab fa-github"></i></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer"><i class="fab fa-linkedin-in"></i></a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <p>© {{ now()->year }} {{ $settings['site_name'] ?? 'KIYODEV' }}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>

    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script src="{{ asset('js/site.js') }}"></script>
    @stack('scripts')
  </body>
</html>
