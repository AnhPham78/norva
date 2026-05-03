export default function WhyUsSection() {
  return (
    <section aria-labelledby="why-title">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="tag">Tại Sao Chọn NORVA</span>
          <h2 id="why-title">Cam Kết Của Chúng Tôi</h2>
        </div>
        <div className="why-grid">
          <div className="why-item">
            <div className="why-icon">
              <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
            <h3>Giao Hàng Miễn Phí</h3>
            <p>Toàn quốc, không tính phí vận chuyển cho đơn từ 5 triệu đồng.</p>
          </div>
          <div className="why-item">
            <div className="why-icon">
              <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3>Bảo Hành 5 Năm</h3>
            <p>Cam kết chất lượng với chính sách bảo hành toàn diện 5 năm.</p>
          </div>
          <div className="why-item">
            <div className="why-icon">
              <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            </div>
            <h3>Lắp Đặt Tận Nhà</h3>
            <p>Đội ngũ kỹ thuật chuyên nghiệp lắp đặt và hoàn thiện tại nhà bạn.</p>
          </div>
          <div className="why-item">
            <div className="why-icon">
              <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <h3>Tư Vấn Chuyên Sâu</h3>
            <p>Nhà thiết kế nội thất sẵn sàng tư vấn miễn phí theo phong cách của bạn.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
