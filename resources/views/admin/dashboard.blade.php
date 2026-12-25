@extends('layouts.admin')

@section('title', 'Bảng điều khiển')
@section('page-title', 'Bảng điều khiển')
@section('page-subtitle', 'Tổng quan nhanh về nội dung đang có trong hệ thống')

@section('content')
  <div class="grid">
    @foreach($stats as $stat)
      @php
          $tone = match ($stat['label']) {
              'Mẫu giao diện' => 'blue',
              'Dự án' => 'green',
              'Tin tức' => 'purple',
              default => 'orange',
          };
      @endphp
      <article class="stat {{ $tone }}">
        <div class="label">{{ $stat['label'] }}</div>
        <div class="value">{{ $stat['value'] }}</div>
      </article>
    @endforeach

    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Trạng thái hệ thống</h2>
        </div>
      </div>
      <div class="panel-body">
        <p class="muted">Project này là Laravel chạy bằng `php artisan serve`, render Blade trực tiếp cho public site và admin panel; nội dung public đang lưu ở `storage/app/data`, còn `người dùng` và `liên hệ` đã lưu trong database MySQL.</p>
        <p class="muted">Hệ thống hiện quản lý `Mẫu giao diện`, `Dự án`, `Tin tức mới nhất`, `Liên hệ`, `Logo`, `Favicon`, `Logo chia sẻ` và `Đối tác của chúng tôi`.</p>
        <p class="muted">Nếu chưa có admin nào, lần đăng nhập đầu tiên sẽ tự tạo tài khoản và đăng nhập ngay.</p>
      </div>
    </section>
  </div>
@endsection
