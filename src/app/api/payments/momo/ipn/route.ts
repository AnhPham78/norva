import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { createServiceRoleClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { orderId, resultCode, transId, signature } = body
  const secretKey = process.env.MOMO_SECRET_KEY!

  // Verify HMAC-SHA256 signature
  const rawSig = [
    `accessKey=${process.env.MOMO_ACCESS_KEY}`,
    `amount=${body.amount}`,
    `extraData=${body.extraData}`,
    `message=${body.message}`,
    `orderId=${orderId}`,
    `orderInfo=${body.orderInfo}`,
    `orderType=${body.orderType}`,
    `partnerCode=${body.partnerCode}`,
    `payType=${body.payType}`,
    `requestId=${body.requestId}`,
    `responseTime=${body.responseTime}`,
    `resultCode=${resultCode}`,
    `transId=${transId}`,
  ].join('&')

  const computed = crypto.createHmac('sha256', secretKey).update(rawSig).digest('hex')
  if (computed !== signature) {
    return NextResponse.json({ message: 'Invalid signature' }, { status: 400 })
  }

  if (resultCode === 0) {
    const supabase = createServiceRoleClient()
    await supabase
      .from('orders')
      .update({ payment_status: 'paid', payment_ref: String(transId), status: 'confirmed' })
      .eq('id', orderId)
  }

  return NextResponse.json({ message: 'success' })
}
