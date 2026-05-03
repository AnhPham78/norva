'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useCartStore, formatCartTotal } from '@/store/cartStore'
import { formatVND } from '@/lib/utils/currency'

export default function CartPage() {
  const { items, removeItem, updateQty, total } = useCartStore()
  const shippingFee = total >= 5_000_000 ? 0 : 50_000

  if (!items.length) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <p style={{ color: 'var(--mid)', fontSize: 15 }}>Giỏ hàng của bạn đang trống.</p>
        <Link href="/san-pham" className="btn btn-primary">Khám Phá Sản Phẩm</Link>
      </div>
    )
  }

  return (
    <div style={{ padding: '48px 0', minHeight: '60vh' }}>
      <div className="container">
        <div style={{ marginBottom: 40 }}>
          <span className="tag">Giỏ Hàng</span>
          <h1 style={{ fontSize: '1.8rem' }}>Giỏ Hàng ({items.reduce((s, i) => s + i.quantity, 0)} sản phẩm)</h1>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 48, alignItems: 'flex-start' }}>
          <div>
            {items.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="cart-item" style={{ display: 'flex', gap: 20, paddingBottom: 24, marginBottom: 24, borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: 100, height: 120, flexShrink: 0, background: 'var(--cream)', overflow: 'hidden' }}>
                  {item.image && <Image src={item.image} alt={item.name} width={100} height={120} style={{ objectFit: 'cover', width: '100%', height: '100%' }} unoptimized />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, marginBottom: 4 }}>{item.name}</div>
                  {item.variantName && <div style={{ fontSize: 13, color: 'var(--light)', marginBottom: 8 }}>{item.variantName}</div>}
                  <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 12 }}>{formatVND(item.price)}</div>
                  <div className="cart-item-qty">
                    <button className="qty-btn" onClick={() => updateQty(item.productId, item.variantId, item.quantity - 1)}>−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.productId, item.variantId, item.quantity + 1)}>+</button>
                    <button className="cart-remove-btn" onClick={() => removeItem(item.productId, item.variantId)}>Xóa</button>
                  </div>
                </div>
                <div style={{ fontWeight: 500, flexShrink: 0 }}>{formatVND(item.price * item.quantity)}</div>
              </div>
            ))}
          </div>
          <div className="order-summary-box" style={{ background: 'var(--cream)', padding: 32 }}>
            <h3 style={{ fontSize: 14, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 24 }}>Tóm Tắt</h3>
            <div className="summary-totals">
              <div className="summary-row"><span>Tạm tính</span><strong>{formatCartTotal(total)}</strong></div>
              <div className="summary-row">
                <span>Vận chuyển</span>
                <strong>{shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}</strong>
              </div>
            </div>
            <div className="summary-total" style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 500, fontSize: 15 }}>Tổng cộng</span>
              <span style={{ fontWeight: 600, fontSize: 18 }}>{formatVND(total + shippingFee)}</span>
            </div>
            <Link href="/thanh-toan" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 24 }}>
              Thanh Toán
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
