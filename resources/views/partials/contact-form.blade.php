<form action="{{ route('contact.submit') }}" method="post" class="contact-form">
  @csrf

  <div class="form-group">
    <label for="contact-name">Họ và tên</label>
    <input id="contact-name" type="text" name="name" value="{{ old('name') }}" required placeholder="Nhập tên của bạn">
  </div>

  <div class="form-group">
    <label for="contact-email">Email</label>
    <input id="contact-email" type="email" name="email" value="{{ old('email') }}" placeholder="Nhập email của bạn">
  </div>

  <div class="form-group">
    <label for="contact-phone">Số điện thoại</label>
    <input id="contact-phone" type="tel" name="phone" value="{{ old('phone') }}" placeholder="Nhập số điện thoại">
  </div>

  <div class="form-group">
    <label for="contact-service">Dịch vụ quan tâm</label>
    <select id="contact-service" name="service" required>
      <option value="" @selected(old('service') === '') disabled>Chọn dịch vụ bạn quan tâm</option>
      @foreach([
          'Thiết kế Website',
          'Ứng dụng di động',
          'Phần mềm',
          'Dịch vụ Cloud / VPS',
          'Chăm sóc khách hàng',
          'Thiết kế Logo',
          'Khác',
      ] as $serviceOption)
        <option value="{{ $serviceOption }}" @selected(old('service') === $serviceOption)>{{ $serviceOption }}</option>
      @endforeach
    </select>
  </div>

  <div class="form-group full-width">
    <label for="contact-message">Nội dung</label>
    <textarea id="contact-message" name="message" rows="5" required placeholder="Bạn cần hỗ trợ gì?">{{ old('message') }}</textarea>
  </div>

  <div class="form-group full-width">
    <button type="submit" class="btn-submit">Gửi yêu cầu</button>
  </div>
</form>
