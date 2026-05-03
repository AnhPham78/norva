import { NextRequest, NextResponse } from 'next/server'
import { createVNPayUrl } from '@/lib/payments/vnpay'
import { createServiceRoleClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const { orderId } = await req.json()
  const supabase = createServiceRoleClient()
  const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single()
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 })

  const ipAddr = req.headers.get('x-forwarded-for')?.split(',')[0] ?? '127.0.0.1'
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!

  const paymentUrl = createVNPayUrl({
    orderId: order.id,
    amount: order.total,
    orderInfo: `Thanh toan don hang ${order.order_number}`,
    ipAddr,
    returnUrl: `${process.env.VNPAY_RETURN_URL ?? `${baseUrl}/api/payments/vnpay/ipn`}`,
  })

  return NextResponse.json({ paymentUrl })
}
