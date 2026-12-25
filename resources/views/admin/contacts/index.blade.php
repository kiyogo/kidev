@extends('layouts.admin')

@section('title', 'Liên hệ')
@section('page-title', 'Liên hệ')
@section('page-subtitle', 'Danh sách khách hàng đã gửi yêu cầu từ form Liên hệ với chúng tôi')

@section('content')
  <div class="contacts-stack">
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Hòm thư liên hệ</h2>
          <p>Admin có thể xem trực tiếp toàn bộ thông tin khách hàng đã gửi từ trang liên hệ.</p>
        </div>
      </div>

      @if(count($contacts))
        <div class="contacts-list">
          @foreach($contacts as $contact)
            <article class="contact-card">
              <div class="contact-card-head">
                <div class="contact-person">
                  <h3>{{ $contact['name'] }}</h3>
                  <p>{{ \Carbon\Carbon::parse($contact['date'])->format('d/m/Y H:i') }}</p>
                </div>
                @if(!empty($contact['service']))
                  <span class="contact-chip">{{ $contact['service'] }}</span>
                @endif
              </div>

              <div class="contact-meta">
                <span><i class="fa-solid fa-envelope"></i> {{ $contact['email'] ?: 'Chưa cung cấp email' }}</span>
                <span><i class="fa-solid fa-phone"></i> {{ $contact['phone'] ?: 'Chưa cung cấp số điện thoại' }}</span>
                @if(!empty($contact['ip']))
                  <span><i class="fa-solid fa-globe"></i> IP: {{ $contact['ip'] }}</span>
                @endif
              </div>

              <div class="contact-message">
                {{ $contact['message'] }}
              </div>

              @if(!empty($contact['user_agent']))
                <p class="contact-agent">{{ $contact['user_agent'] }}</p>
              @endif
            </article>
          @endforeach
        </div>
      @else
        <p class="muted">Chưa có yêu cầu liên hệ nào được gửi từ website.</p>
      @endif
    </section>
  </div>
@endsection
