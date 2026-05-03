import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/payments/stripe'
import { createServiceRoleClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const { orderId } = await req.json()
  if (!orderId) return NextResponse.json({ error: 'Missing orderId' }, { status: 400 })

  const supabase = createServiceRoleClient()
  const { data: order } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', orderId)
    .single()

  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 })

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    currency: 'vnd',
    line_items: (order.order_items as any[]).map((item) => ({
      price_data: {
        currency: 'vnd',
        product_data: {
          name: item.product_name,
          ...(item.product_image ? { images: [item.product_image] } : {}),
        },
        unit_amount: item.unit_price,
      },
      quantity: item.quantity,
    })),
    metadata: { orderId: order.id, orderNumber: order.order_number },
    success_url: `${baseUrl}/thanh-toan/xac-nhan/${orderId}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/thanh-toan?cancelled=1`,
  })

  return NextResponse.json({ url: session.url })
}
