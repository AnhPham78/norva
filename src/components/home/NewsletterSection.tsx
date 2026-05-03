'use client'
import { useState } from 'react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="newsletter-section">
      <div className="container">
        <span className="tag" style={{ color: 'var(--accent)' }}>Ưu Đãi Độc Quyền</span>
        <h2>Nhận ưu đãi 10% đơn đầu tiên</h2>
        <p>Đăng ký nhận bản tin để cập nhật bộ sưu tập mới và ưu đãi đặc biệt.</p>
        {status === 'success' ? (
          <p style={{ color: 'var(--accent)', fontSize: 15, marginTop: 16 }}>
            ✓ Đăng ký thành công! Kiểm tra email để nhận mã giảm giá.
          </p>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit} aria-label="Đăng ký nhận bản tin">
            <input
              type="email"
              name="email"
              required
              placeholder="Nhập địa chỉ email của bạn"
              aria-label="Địa chỉ email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'loading'}
            />
            <button type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? '...' : 'Đăng Ký'}
            </button>
          </form>
        )}
        <p className="newsletter-note">Chúng tôi tôn trọng quyền riêng tư. Hủy đăng ký bất cứ lúc nào.</p>
      </div>
    </section>
  )
}
