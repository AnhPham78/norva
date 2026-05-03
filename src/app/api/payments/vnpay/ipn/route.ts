import { NextRequest, NextResponse } from 'next/server'
import { verifyVNPayReturn } from '@/lib/payments/vnpay'
import { createServiceRoleClient } from '@/lib/supabase/server'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const query = Object.fromEntries(searchParams.entries())

  const isValid = verifyVNPayReturn(query)
  if (!isValid) {
    return NextResponse.json({ RspCode: '97', Message: 'Invalid signature' }, { status: 400 })
  }

  const orderId = query.vnp_TxnRef
  const responseCode = query.vnp_ResponseCode
  const transactionId = query.vnp_TransactionNo

  const supabase = createServiceRoleClient()

  if (responseCode === '00') {
    await supabase
      .from('orders')
      .update({
        payment_status: 'paid',
        payment_ref: transactionId,
        status: 'confirmed',
      })
      .eq('id', orderId)

    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_BASE_URL}/thanh-toan/xac-nhan/${orderId}`
    )
  } else {
    await supabase.from('orders').update({ payment_status: 'failed' }).eq('id', orderId)
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_BASE_URL}/thanh-toan?error=payment_failed`
    )
  }
}
