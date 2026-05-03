'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore, formatCartTotal } from '@/store/cartStore'

export default function CartDrawer() {
  const { items, isOpen, closeDrawer, removeItem, updateQty, total } = useCartStore()

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={closeDrawer} />
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`} aria-label="Giỏ hàng" aria-hidden={!isOpen}>
        <div className="cart-drawer-header">
          <h3>Giỏ Hàng {items.length > 0 && `(${items.reduce((s, i) => s + i.quantity, 0)})`}</h3>
          <button className="cart-close-btn" onClick={closeDrawer} aria-label="Đóng giỏ hàng">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="cart-items-list">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Giỏ hàng của bạn đang trống.</p>
              <button className="btn btn-outline" onClick={closeDrawer}>Tiếp Tục Mua Sắm</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="cart-item">
                <div className="cart-item-image">
                  {item.image && (
                    <Image src={item.image} alt={item.name} width={80} height={96} style={{ objectFit: 'cover', width: '100%', height: '100%' }} unoptimized />
                  )}
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  {item.variantName && <div className="cart-item-variant">{item.variantName}</div>}
                  <div className="cart-item-price">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                  </div>
                  <div className="cart-item-qty">
                    <button className="qty-btn" onClick={() => updateQty(item.productId, item.variantId, item.quantity - 1)}>−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.productId, item.variantId, item.quantity + 1)}>+</button>
                    <button className="cart-remove-btn" onClick={() => removeItem(item.productId, item.variantId)} aria-label="Xóa sản phẩm">×</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Tạm tính</span>
              <strong>{formatCartTotal(total)}</strong>
            </div>
            <Link href="/thanh-toan" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={closeDrawer}>
              Thanh Toán
            </Link>
            <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={closeDrawer}>
              Tiếp Tục Mua Sắm
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
