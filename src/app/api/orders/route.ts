import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceRoleClient } from '@/lib/supabase/server'
import { generateOrderNumber } from '@/lib/utils/orderNumber'

interface OrderItem {
  productId: string
  variantId: string | null
  name: string
  variantName: string | null
  price: number
  quantity: number
  image: string
}

interface CreateOrderBody {
  items: OrderItem[]
  shipping: {
    fullName: string
    phone: string
    address: string
    ward: string
    district: string
    province: string
  }
  paymentMethod: 'stripe' | 'momo' | 'vnpay' | 'cod'
  notes?: string
}

export async function POST(req: NextRequest) {
  const body: CreateOrderBody = await req.json()
  const { items, shipping, paymentMethod, notes } = body

  if (!items?.length || !shipping || !paymentMethod) {
    return NextResponse.json({ error: 'Thiếu thông tin đơn hàng' }, { status: 400 })
  }

  // Validate item prices server-side
  const serviceSupabase = createServiceRoleClient()
  const productIds = [...new Set(items.map((i) => i.productId))]
  const { data: products } = await serviceSupabase
    .from('products')
    .select('id, base_price, product_variants(id, price_delta)')
    .in('id', productIds)

  const productMap = new Map((products as any[])?.map((p: any) => [p.id, p]) ?? [])

  let subtotal = 0
  const validatedItems = items.map((item) => {
    const product = productMap.get(item.productId)
    if (!product) throw new Error(`Product not found: ${item.productId}`)
    const variant = (product.product_variants as any[])?.find((v: any) => v.id === item.variantId)
    const unitPrice = product.base_price + (variant?.price_delta ?? 0)
    const itemSubtotal = unitPrice * item.quantity
    subtotal += itemSubtotal
    return { ...item, price: unitPrice, subtotal: itemSubtotal }
  })

  const shippingFee = subtotal >= 5_000_000 ? 0 : 50_000
  const total = subtotal + shippingFee

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const orderNumber = generateOrderNumber()

  const { data: order, error: orderError } = await serviceSupabase
    .from('orders')
    .insert({
      order_number: orderNumber,
      user_id: user?.id ?? null,
      shipping_name: shipping.fullName,
      shipping_phone: shipping.phone,
      shipping_address: shipping.address,
      shipping_ward: shipping.ward,
      shipping_district: shipping.district,
      shipping_province: shipping.province,
      subtotal,
      shipping_fee: shippingFee,
      discount: 0,
      total,
      payment_method: paymentMethod,
      payment_status: paymentMethod === 'cod' ? 'pending' : 'pending',
      status: paymentMethod === 'cod' ? 'confirmed' : 'pending',
      notes: notes ?? null,
    })
    .select()
    .single()

  if (orderError) {
    console.error('Order creation error:', orderError)
    return NextResponse.json({ error: 'Không thể tạo đơn hàng' }, { status: 500 })
  }

  await serviceSupabase.from('order_items').insert(
    validatedItems.map((item) => ({
      order_id: order.id,
      product_id: item.productId,
      variant_id: item.variantId,
      product_name: item.name,
      variant_name: item.variantName,
      unit_price: item.price,
      quantity: item.quantity,
      subtotal: item.subtotal,
      product_image: item.image,
    }))
  )

  // Clear Supabase cart for logged-in users
  if (user?.id) {
    await serviceSupabase.from('cart_items').delete().eq('user_id', user.id)
  }

  return NextResponse.json({ orderId: order.id, orderNumber, total })
}
