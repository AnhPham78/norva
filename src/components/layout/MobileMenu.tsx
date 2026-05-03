'use client'
import Link from 'next/link'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: Props) {
  return (
    <>
      {isOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 399 }}
          onClick={onClose}
        />
      )}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <div className="mobile-menu-header">
          <span className="logo">NOR<span>VA</span></span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 24 }}>×</button>
        </div>
        <nav onClick={onClose}>
          <Link href="/san-pham">Sản Phẩm</Link>
          <Link href="/#collections">Bộ Sưu Tập</Link>
          <Link href="/#about">Về Chúng Tôi</Link>
          <Link href="/#contact">Liên Hệ</Link>
          <Link href="/dang-nhap">Đăng Nhập</Link>
          <Link href="/gio-hang">Giỏ Hàng</Link>
        </nav>
      </div>
    </>
  )
}
