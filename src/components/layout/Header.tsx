'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useCartStore } from '@/store/cartStore'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'
import CartDrawer from '@/components/cart/CartDrawer'
import AuthModal from '@/components/auth/AuthModal'
import MobileMenu from '@/components/layout/MobileMenu'

export default function Header() {
  const { itemCount, openDrawer } = useCartStore()
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [authOpen, setAuthOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    const supabase = createClient()
    if (!supabase) return
    supabase.auth.getUser().then((res: { data: { user: User | null } }) => setUser(res.data.user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_: string, session: { user: User } | null) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
  }

  return (
    <>
      <header>
        <div className="container">
          <div className="header-inner">
            <Link href="/" className="logo" aria-label="NORVA - Trang chủ">
              NOR<span>VA</span>
            </Link>

            <nav aria-label="Điều hướng chính">
              <Link href="/san-pham">Sản Phẩm</Link>
              <Link href="/#collections">Bộ Sưu Tập</Link>
              <Link href="/#about">Về Chúng Tôi</Link>
              <Link href="/#contact">Liên Hệ</Link>
            </nav>

            <div className="header-actions">
              <button aria-label="Tìm kiếm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </button>

              {user ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Link href="/tai-khoan" style={{ padding: 4 }} aria-label="Tài khoản">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                  </Link>
                  <button onClick={handleSignOut} style={{ fontSize: 12, letterSpacing: '0.04em' }}>
                    Đăng Xuất
                  </button>
                </div>
              ) : (
                <button onClick={() => setAuthOpen(true)} aria-label="Đăng nhập">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </button>
              )}

              <button className="cart-btn" onClick={openDrawer} aria-label="Giỏ hàng">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                {mounted && itemCount > 0 && <span className="cart-badge">{itemCount > 9 ? '9+' : itemCount}</span>}
              </button>

              <button className="menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
