import Link from 'next/link'
import Image from 'next/image'

export default function BannerAbout() {
  return (
    <section className="banner-section" id="about" aria-labelledby="about-title" style={{ padding: 0 }}>
      <div className="banner-grid">
        <div className="banner-image">
          <Image
            src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80&auto=format&fit=crop"
            alt="Xưởng sản xuất nội thất NORVA"
            fill
            style={{ objectFit: 'cover' }}
            unoptimized
          />
        </div>
        <div className="banner-content">
          <span className="tag">Câu Chuyện Của Chúng Tôi</span>
          <h2 id="about-title">Nghệ thuật trong từng đường nét</h2>
          <p>
            Mỗi sản phẩm NORVA được tạo ra bởi những nghệ nhân lành nghề, sử dụng gỗ được khai thác bền vững từ rừng Bắc Âu. Chúng tôi tin rằng nội thất đẹp không cần phức tạp – chỉ cần chất lượng và sự chăm chú đến từng chi tiết.
          </p>
          <Link href="/san-pham" className="btn btn-primary">Tìm Hiểu Thêm</Link>
        </div>
      </div>
    </section>
  )
}
