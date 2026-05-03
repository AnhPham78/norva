const items = [
  'Giao hàng miễn phí toàn quốc',
  'Bảo hành 5 năm',
  'Đổi trả trong 30 ngày',
  'Tư vấn thiết kế miễn phí',
  'Lắp đặt tận nhà',
  'Chất liệu bền vững',
]

export default function MarqueeSection() {
  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="marquee-item">
            {item} <span className="marquee-dot" />
          </div>
        ))}
      </div>
    </div>
  )
}
