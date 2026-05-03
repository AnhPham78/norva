import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const { email } = await req.json()
  if (!email || !email.includes('@')) {
    return NextResponse.json({ error: 'Email không hợp lệ' }, { status: 400 })
  }

  const supabase = await createClient()
  const { error } = await (supabase as any)
    .from('newsletter_subscribers')
    .insert({ email: email.toLowerCase().trim() })

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json({ message: 'Email đã đăng ký' }, { status: 200 })
    }
    return NextResponse.json({ error: 'Lỗi server' }, { status: 500 })
  }

  return NextResponse.json({ message: 'Đăng ký thành công' })
}
