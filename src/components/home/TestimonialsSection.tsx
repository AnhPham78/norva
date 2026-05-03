import Image from 'next/image'

const reviews = [
  {
    id: 1,
    stars: 5,
    text: '"Sofa Oslo thực sự vượt kỳ vọng. Vải linen mềm mại, khung gỗ chắc chắn. Phòng khách nhà mình đẹp hẳn lên sau khi đặt chiếc sofa này."',
    name: 'Nguyễn Thị Lan',
    location: 'TP. Hồ Chí Minh',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    id: 2,
    stars: 5,
    text: '"Dịch vụ lắp đặt cực kỳ chuyên nghiệp. Đội ngũ đến đúng giờ, lắp xong dọn dẹp sạch sẽ. Bàn Bergen trông đẹp hơn cả ảnh catalogue."',
    name: 'Trần Minh Khoa',
    location: 'Hà Nội',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
  {
    id: 3,
    stars: 4,
    text: '"Mua bộ ghế ăn Stockholm cho căn hộ mới, giá hợp lý mà chất lượng cao. Đặc biệt thích mùi gỗ tự nhiên. Sẽ quay lại mua thêm tủ kệ."',
    name: 'Phạm Thu Hà',
    location: 'Đà Nẵng',
    avatar: 'https://i.pravatar.cc/80?img=31',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section" aria-labelledby="review-title">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <span className="tag">Khách Hàng Nói Gì</span>
          <h2 id="review-title">Đánh Giá Thực Tế</h2>
        </div>
        <div className="testimonials-grid">
          {reviews.map((r) => (
            <div key={r.id} className="testimonial-card">
              <div className="testimonial-stars">{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
              <p className="testimonial-text">{r.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <Image src={r.avatar} alt={r.name} width={40} height={40} style={{ borderRadius: '50%' }} unoptimized />
                </div>
                <div>
                  <div className="author-name">{r.name}</div>
                  <div className="author-location">{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
