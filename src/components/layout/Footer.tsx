import Link from 'next/link'

export default function Footer() {
  return (
    <footer id="contact" aria-label="Footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo" style={{ color: 'white' }}>NOR<span>VA</span></Link>
            <p className="footer-desc">
              Nội thất Scandinavian hiện đại. Chúng tôi tin vào vẻ đẹp của sự đơn giản và chất lượng bền vững qua thời gian.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Facebook NORVA">f</a>
              <a href="#" className="social-link" aria-label="Instagram NORVA">in</a>
              <a href="#" className="social-link" aria-label="Pinterest NORVA">P</a>
              <a href="#" className="social-link" aria-label="YouTube NORVA">▶</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Sản Phẩm</h4>
            <ul>
              <li><Link href="/danh-muc/phong-khach">Phòng Khách</Link></li>
              <li><Link href="/danh-muc/phong-ngu">Phòng Ngủ</Link></li>
              <li><Link href="/danh-muc/phong-an">Phòng Ăn</Link></li>
              <li><Link href="/danh-muc/van-phong">Văn Phòng</Link></li>
              <li><Link href="/san-pham">Tất Cả Sản Phẩm</Link></li>
              <li><Link href="/san-pham?badge=sale">Sale Off</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Hỗ Trợ</h4>
            <ul>
              <li><a href="#">Chính Sách Vận Chuyển</a></li>
              <li><a href="#">Đổi Trả &amp; Hoàn Tiền</a></li>
              <li><a href="#">Bảo Hành</a></li>
              <li><a href="#">Hướng Dẫn Chọn Đồ</a></li>
              <li><a href="#">Câu Hỏi Thường Gặp</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Liên Hệ</h4>
            <ul>
              <li><a href="tel:+842812345678">028 1234 5678</a></li>
              <li><a href="mailto:hello@norva.vn">hello@norva.vn</a></li>
              <li><a href="#">123 Nguyễn Huệ, Q.1<br />TP. HCM</a></li>
              <li style={{ marginTop: 16 }}><a href="#">T2–T7: 9:00 – 21:00</a></li>
              <li><a href="#">CN: 10:00 – 18:00</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 NORVA Furniture. Bảo lưu mọi quyền.</p>
          <div className="footer-payment" aria-label="Phương thức thanh toán">
            <span className="payment-badge">VISA</span>
            <span className="payment-badge">Mastercard</span>
            <span className="payment-badge">Momo</span>
            <span className="payment-badge">ZaloPay</span>
            <span className="payment-badge">COD</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
