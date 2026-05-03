import { NextRequest, NextResponse } from 'next/server'
import { createMoMoPaymentRequest } from '@/lib/payments/momo'
import { createServiceRoleClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const { orderId } = await req.json()
  const supabase = createServiceRoleClient()
  const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single()
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 })

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!
  const { endpoint, body } = createMoMoPaymentRequest({
    orderId: order.id,
    orderNumber: order.order_number,
    amount: order.total,
    orderInfo: `Thanh toan don hang ${order.order_number}`,
    redirectUrl: `${baseUrl}/thanh-toan/xac-nhan/${order.id}`,
    ipnUrl: `${process.env.MOMO_IPN_URL ?? `${baseUrl}/api/payments/momo/ipn`}`,
  })

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  const data = await response.json()
  if (data.resultCode !== 0) {
    return NextResponse.json({ error: data.message }, { status: 400 })
  }

  return NextResponse.json({ payUrl: data.payUrl })
}
