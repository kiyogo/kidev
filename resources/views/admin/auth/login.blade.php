<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Đăng nhập quản trị</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css">
    <link rel="stylesheet" href="{{ asset('css/site.css') }}">
  </head>
  <body class="admin-body">
    <div class="login-page">
      <div class="bg-decoration">
        <div class="bubble bubble-1"></div>
        <div class="bubble bubble-2"></div>
        <div class="bubble bubble-3"></div>
      </div>

      <div class="login-card" data-aos="zoom-in" data-aos-duration="1000">
        <div class="login-header">
          <div class="logo-wrapper">
            <div class="logo-circle">
              <i class="fas fa-fingerprint"></i>
            </div>
          </div>
          <h1>Hệ thống Quản trị</h1>
          <p>Chào mừng trở lại. Hãy đăng nhập để bắt đầu.</p>
        </div>

        @if($errors->any() || session('error'))
          <div class="error-alert">
            <div class="alert-icon"><i class="fas fa-exclamation-triangle"></i></div>
            <div class="alert-text">{{ session('error') ?: $errors->first() }}</div>
          </div>
        @endif

        @if(session('success'))
          <div class="error-alert success-alert">
            <div class="alert-icon"><i class="fas fa-circle-check"></i></div>
            <div class="alert-text">{{ session('success') }}</div>
          </div>
        @endif

        <form action="{{ route('admin.login.submit') }}" method="post" class="login-form">
          @csrf

          <div class="form-group">
            <label for="username">Tên đăng nhập</label>
            <div class="input-field">
              <i class="fas fa-user-shield"></i>
              <input id="username" type="text" name="username" value="{{ old('username') }}" required autofocus placeholder="admin_user">
            </div>
          </div>

          <div class="form-group">
            <label for="password">Mật khẩu an toàn</label>
            <div class="input-field">
              <i class="fas fa-key"></i>
              <input id="password" type="password" name="password" required placeholder="••••••••">
            </div>
          </div>

          <button type="submit" class="btn-submit">
            <span>Xác nhận danh tính</span>
            <i class="fas fa-chevron-right"></i>
          </button>
        </form>

        <div class="login-note">Nếu hệ thống chưa có tài khoản nào, lần đăng nhập đầu tiên sẽ tự tạo tài khoản admin mới bằng chính thông tin bạn nhập.</div>

        <div class="login-footer">
          <a href="{{ route('home') }}" class="back-link">
            <i class="fas fa-long-arrow-alt-left"></i>
            Quay lại trang chủ
          </a>
        </div>
      </div>
    </div>

    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script src="{{ asset('js/site.js') }}"></script>
  </body>
</html>
