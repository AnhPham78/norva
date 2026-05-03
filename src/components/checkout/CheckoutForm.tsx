'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cartStore'
import { formatVND } from '@/lib/utils/currency'

const PROVINCES = ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ', 'Hải Phòng', 'Bình Dương', 'Đồng Nai', 'Khánh Hòa', 'Nghệ An', 'Thừa Thiên Huế']

type PaymentMethod = 'stripe' | 'momo' | 'vnpay' | 'cod'

export default function CheckoutForm() {
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod')
  const [form, setForm] = useState({
    fullName: '', phone: '', address: '',
    ward: '', district: '', province: 'TP. Hồ Chí Minh', notes: '',
  })

  const shippingFee = total >= 5_000_000 ? 0 : 50_000
  const finalTotal = total + shippingFee

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!items.length) { setError('Giỏ hàng trống'); return }
    setLoading(true); setError('')

    try {
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId, variantId: i.variantId,
            name: i.name, variantName: i.variantName,
            price: i.price, quantity: i.quantity, image: i.image,
          })),
          shipping: {
            fullName: form.fullName, phone: form.phone,
            address: form.address, ward: form.ward,
            district: form.district, province: form.province,
          },
          paymentMethod,
          notes: form.notes || undefined,
        }),
      })

      if (!orderRes.ok) {
        const err = await orderRes.json()
        throw new Error(err.error ?? 'Lỗi tạo đơn hàng')
      }

      const { orderId } = await orderRes.json()
      clearCart()

      if (paymentMethod === 'cod') {
        router.push(`/thanh-toan/xac-nhan/${orderId}`)
        return
      }

      if (paymentMethod === 'stripe') {
        const stripeRes = await fetch('/api/payments/stripe/create-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId }),
        })
        const { url } = await stripeRes.json()
        window.location.href = url
        return
      }

      if (paymentMethod === 'momo') {
        const momoRes = await fetch('/api/payments/momo/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId }),
        })
        const { payUrl } = await momoRes.json()
        window.location.href = payUrl
        return
      }

      if (paymentMethod === 'vnpay') {
        const vnpayRes = await fetch('/api/payments/vnpay/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId }),
        })
        const { paymentUrl } = await vnpayRes.json()
        window.location.href = paymentUrl
        return
      }
    } catch (err: any) {
      setError(err.message ?? 'Đã có lỗi xảy ra')
    } finally {
      setLoading(false)
    }
  }

  if (!items.length) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px' }}>
        <p style={{ color: 'var(--mid)', marginBottom: 24 }}>Giỏ hàng của bạn đang trống.</p>
        <a href="/san-pham" className="btn btn-primary">Mua Sắm Ngay</a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="checkout-grid">
        <div>
          {/* Shipping Address */}
          <div className="checkout-section">
            <h3>Địa Chỉ Giao Hàng</h3>
            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="fullName">Họ và Tên *</label>
                <input id="fullName" name="fullName" type="text" required value={form.fullName} onChange={handleChange} placeholder="Nguyễn Văn A" />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Số Điện Thoại *</label>
                <input id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} placeholder="0901 234 567" />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="address">Địa Chỉ (Số nhà, Đường) *</label>
              <input id="address" name="address" type="text" required value={form.address} onChange={handleChange} placeholder="123 Nguyễn Huệ" />
            </div>
            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="ward">Phường / Xã *</label>
                <input id="ward" name="ward" type="text" required value={form.ward} onChange={handleChange} placeholder="Phường Bến Nghé" />
              </div>
              <div className="form-field">
                <label htmlFor="district">Quận / Huyện *</label>
                <input id="district" name="district" type="text" required value={form.district} onChange={handleChange} placeholder="Quận 1" />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="province">Tỉnh / Thành Phố *</label>
              <select id="province" name="province" value={form.province} onChange={handleChange}>
                {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="notes">Ghi Chú</label>
              <input id="notes" name="notes" type="text" value={form.notes} onChange={handleChange} placeholder="Giao giờ hành chính, gọi trước khi giao..." />
            </div>
          </div>

          {/* Payment Method */}
          <div className="checkout-section">
            <h3>Phương Thức Thanh Toán</h3>
            <div className="payment-tabs">
              {([
                { id: 'stripe', label: 'Thẻ VISA/MC' },
                { id: 'momo', label: 'MoMo' },
                { id: 'vnpay', label: 'VNPay' },
                { id: 'cod', label: 'COD' },
              ] as { id: PaymentMethod; label: string }[]).map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  className={`payment-tab ${paymentMethod === pm.id ? 'active' : ''}`}
                  onClick={() => setPaymentMethod(pm.id)}
                >
                  {pm.label}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 13, color: 'var(--mid)', lineHeight: 1.6 }}>
              {paymentMethod === 'cod' && 'Thanh toán bằng tiền mặt khi nhận hàng. Nhân viên giao hàng sẽ thu tiền tại nhà bạn.'}
              {paymentMethod === 'stripe' && 'Thanh toán an toàn bằng thẻ VISA/Mastercard qua Stripe. Hỗ trợ 3D Secure.'}
              {paymentMethod === 'momo' && 'Thanh toán qua ví điện tử MoMo. Bạn sẽ được chuyển đến trang MoMo để hoàn tất.'}
              {paymentMethod === 'vnpay' && 'Thanh toán qua VNPay – hỗ trợ ATM nội địa, VISA/Mastercard, QR Code.'}
            </div>
          </div>

          {error && <p style={{ color: '#e53e3e', fontSize: 13, marginBottom: 16 }}>{error}</p>}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '16px' }}
            disabled={loading}
          >
            {loading ? 'Đang xử lý...' : `Đặt Hàng – ${formatVND(finalTotal)}`}
          </button>
        </div>

        {/* Order Summary */}
        <div className="order-summary-box">
          <h3>Tóm Tắt Đơn Hàng</h3>
          {items.map((item) => (
            <div key={`${item.productId}-${item.variantId}`} className="summary-item">
              <div className="summary-item-img">
                {item.image && <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
              </div>
              <div className="summary-item-info">
                <div className="summary-item-name">{item.name}</div>
                {item.variantName && <div className="summary-item-variant">{item.variantName} × {item.quantity}</div>}
              </div>
              <div className="summary-item-price">{formatVND(item.price * item.quantity)}</div>
            </div>
          ))}
          <div className="summary-totals">
            <div className="summary-row">
              <span>Tạm tính</span><strong>{formatVND(total)}</strong>
            </div>
            <div className="summary-row">
              <span>Vận chuyển</span>
              <strong>{shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}</strong>
            </div>
          </div>
          <div className="summary-total">
            <span>Tổng cộng</span>
            <span style={{ fontWeight: 600, fontSize: 18 }}>{formatVND(finalTotal)}</span>
          </div>
        </div>
      </div>
    </form>
  )
}
