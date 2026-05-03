import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { formatVND } from '@/lib/utils/currency'

export const metadata: Metadata = {
  title: 'Đặt Hàng Thành Công',
  robots: { index: false, follow: false },
}

export default async function OrderConfirmPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params
  const supabase = await createClient()

  const { data: order } = await (supabase as any)
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', orderId)
    .single() as { data: any }

  if (!order) {
    return (
      <div className="order-confirm">
        <h1>Không tìm thấy đơn hàng</h1>
        <Link href="/" className="btn btn-primary" style={{ marginTop: 24 }}>Về Trang Chủ</Link>
      </div>
    )
  }

  const paymentLabels: Record<string, string> = {
    stripe: 'Thẻ VISA/Mastercard',
    momo: 'MoMo',
    vnpay: 'VNPay',
    cod: 'Thanh toán khi nhận hàng (COD)',
  }

  return (
    <div className="order-confirm">
      <div className="order-confirm-icon">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <h1>Đặt Hàng Thành Công!</h1>
      <p className="order-number">Mã đơn hàng: <strong>{order.order_number}</strong></p>

      <div className="order-details-box">
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--light)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>Sản Phẩm</div>
          {(order.order_items as any[]).map((item: any) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
              <span>{item.product_name}{item.variant_name ? ` – ${item.variant_name}` : ''} × {item.quantity}</span>
              <span>{formatVND(item.subtotal)}</span>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
            <span style={{ color: 'var(--mid)' }}>Tạm tính</span><span>{formatVND(order.subtotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
            <span style={{ color: 'var(--mid)' }}>Phí vận chuyển</span>
            <span>{order.shipping_fee === 0 ? 'Miễn phí' : formatVND(order.shipping_fee)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 16, marginTop: 12 }}>
            <span>Tổng cộng</span><span>{formatVND(order.total)}</span>
          </div>
        </div>

        <div style={{ fontSize: 13, lineHeight: 1.8 }}>
          <div style={{ fontSize: 12, color: 'var(--light)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>Giao Đến</div>
          <div>{order.shipping_name} – {order.shipping_phone}</div>
          <div style={{ color: 'var(--mid)' }}>{order.shipping_address}, {order.shipping_ward}, {order.shipping_district}, {order.shipping_province}</div>
        </div>

        <div style={{ marginTop: 16, fontSize: 13 }}>
          <span style={{ color: 'var(--mid)' }}>Thanh toán: </span>
          <strong>{paymentLabels[order.payment_method] ?? order.payment_method}</strong>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/san-pham" className="btn btn-outline">Tiếp Tục Mua Sắm</Link>
        <Link href="/don-hang" className="btn btn-primary">Xem Đơn Hàng</Link>
      </div>
    </div>
  )
}
