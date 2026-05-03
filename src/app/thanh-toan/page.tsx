import type { Metadata } from 'next'
import CheckoutForm from '@/components/checkout/CheckoutForm'

export const metadata: Metadata = {
  title: 'Thanh Toán',
  robots: { index: false, follow: false },
}

export default function CheckoutPage() {
  return (
    <div style={{ minHeight: '80vh', padding: '48px 0' }}>
      <div className="container">
        <div style={{ marginBottom: 40 }}>
          <span className="tag">Bước Cuối</span>
          <h1 style={{ fontSize: '1.6rem' }}>Thanh Toán</h1>
        </div>
        <CheckoutForm />
      </div>
    </div>
  )
}
