'use client'
import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function RegisterPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const supabase = createClient()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: fullName } },
    })
    setLoading(false)
    if (error) { setError(error.message) } else { setSuccess(true) }
  }

  return (
    <div style={{ maxWidth: 440, margin: '80px auto', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <Link href="/" className="logo" style={{ fontSize: '1.6rem' }}>NOR<span>VA</span></Link>
        <p style={{ color: 'var(--mid)', marginTop: 8, fontSize: 14 }}>Tạo tài khoản để theo dõi đơn hàng</p>
      </div>
      {success ? (
        <div style={{ textAlign: 'center', padding: '24px', background: 'var(--cream)' }}>
          <p style={{ fontSize: 15, marginBottom: 16 }}>✓ Đăng ký thành công!</p>
          <p style={{ fontSize: 13, color: 'var(--mid)' }}>Kiểm tra email <strong>{email}</strong> để xác nhận tài khoản.</p>
          <Link href="/dang-nhap" className="btn btn-primary" style={{ marginTop: 24 }}>Đăng Nhập</Link>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleRegister}>
          {error && <p className="form-error">{error}</p>}
          <label htmlFor="fullName">Họ và Tên</label>
          <input id="fullName" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Nguyễn Văn A" />
          <label htmlFor="email">Email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hello@email.com" />
          <label htmlFor="password">Mật Khẩu</label>
          <input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Tối thiểu 6 ký tự" />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} disabled={loading}>
            {loading ? 'Đang đăng ký...' : 'Đăng Ký'}
          </button>
        </form>
      )}
      <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--mid)', marginTop: 24 }}>
        Đã có tài khoản? <Link href="/dang-nhap" style={{ color: 'var(--charcoal)', fontWeight: 500 }}>Đăng nhập</Link>
      </p>
    </div>
  )
}
