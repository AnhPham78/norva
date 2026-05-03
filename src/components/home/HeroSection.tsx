import Link from 'next/link'
import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="hero" aria-label="Hero" style={{ padding: 0 }}>
      <div className="hero-content" style={{ background: 'var(--cream)' }}>
        <div style={{ maxWidth: 520, marginLeft: 'auto', padding: '80px 60px 80px 40px' }}>
          <span className="tag">Bộ Sưu Tập Mới 2025</span>
          <h1 className="hero-headline">
            Không gian sống<br />
            <em style={{ fontStyle: 'italic', color: 'var(--accent2)' }}>thuần khiết</em>
          </h1>
          <p className="hero-sub">
            Nội thất Scandinavian được thiết kế để mang lại sự tĩnh lặng và vẻ đẹp tinh tế cho ngôi nhà của bạn. Chất lượng bền vững, hình dáng vượt thời gian.
          </p>
          <div className="hero-cta">
            <Link href="/san-pham" className="btn btn-primary">
              Khám Phá Ngay
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/#collections" className="btn btn-outline">Xem Bộ Sưu Tập</Link>
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-num">12K+</div>
              <div className="stat-label">Khách hàng</div>
            </div>
            <div>
              <div className="stat-num">850+</div>
              <div className="stat-label">Sản phẩm</div>
            </div>
            <div>
              <div className="stat-num">4.9★</div>
              <div className="stat-label">Đánh giá</div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-image" aria-hidden="true">
        <Image
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80&auto=format&fit=crop"
          alt="Phòng khách nội thất Scandinavian hiện đại"
          fill
          priority
          style={{ objectFit: 'cover' }}
          unoptimized
        />
        <div className="hero-badge">
          <div className="badge-label">Bán chạy nhất</div>
          <div className="badge-value">Sofa Oslo Collection</div>
          <div className="stars">★★★★★</div>
        </div>
      </div>
    </section>
  )
}
