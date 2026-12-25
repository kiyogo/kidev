<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Quản trị hệ thống')</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
    <link rel="stylesheet" href="{{ asset('css/site.css') }}">
    @stack('head')
  </head>
  <body class="admin-body">
    <div class="admin-shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="logo">K</div>
          <div class="brand-text">
            <div class="brand-title">{{ $settings['site_name'] ?? 'KIYODEV' }}</div>
            <div class="brand-sub">Admin</div>
          </div>
        </div>

        <nav class="nav">
          <a href="{{ route('admin.dashboard') }}" @class(['nav-item', 'active' => request()->routeIs('admin.dashboard')])>
            <span class="icon"><i class="fa-solid fa-chart-line"></i></span>
            <span>Bảng điều khiển</span>
          </a>
          <a href="{{ route('admin.interfaces') }}" @class(['nav-item', 'active' => request()->routeIs('admin.interfaces*')])>
            <span class="icon"><i class="fa-solid fa-layer-group"></i></span>
            <span>Thư viện mẫu</span>
          </a>
          <a href="{{ route('admin.projects') }}" @class(['nav-item', 'active' => request()->routeIs('admin.projects*')])>
            <span class="icon"><i class="fa-solid fa-briefcase"></i></span>
            <span>Dự án tiêu biểu</span>
          </a>
          <a href="{{ route('admin.news') }}" @class(['nav-item', 'active' => request()->routeIs('admin.news*')])>
            <span class="icon"><i class="fa-solid fa-newspaper"></i></span>
            <span>Tin tức mới nhất</span>
          </a>
          <a href="{{ route('admin.contacts') }}" @class(['nav-item', 'active' => request()->routeIs('admin.contacts*')])>
            <span class="icon"><i class="fa-solid fa-envelope-open-text"></i></span>
            <span>Liên hệ</span>
          </a>
          <a href="{{ route('admin.settings') }}" @class(['nav-item', 'active' => request()->routeIs('admin.settings*')])>
            <span class="icon"><i class="fa-solid fa-gear"></i></span>
            <span>Cài đặt</span>
          </a>
        </nav>

        <form action="{{ route('admin.logout') }}" method="post">
          @csrf
          <button class="logout" type="submit">Đăng xuất</button>
        </form>
      </aside>

      <main class="main">
        <header class="topbar">
          <div>
            <h1 class="title">@yield('page-title', 'Quản trị')</h1>
            <p class="admin-subtitle">@yield('page-subtitle', 'Quản lý nội dung và cài đặt hệ thống')</p>
          </div>
          <div class="right">
            <span>{{ $adminUser['username'] ?? 'administrator' }}</span>
          </div>
        </header>

        <div class="content">
          @include('partials.flash')
          @yield('content')
        </div>
      </main>
    </div>

    <script src="{{ asset('js/site.js') }}"></script>
    @stack('scripts')
  </body>
</html>
