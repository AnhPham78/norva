import crypto from 'crypto'
import qs from 'qs'

export function createVNPayUrl(params: {
  orderId: string
  amount: number
  orderInfo: string
  ipAddr: string
  returnUrl: string
}): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  const createDate =
    `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}` +
    `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`

  let vnpParams: Record<string, string | number> = {
    vnp_Version: '2.1.0',
    vnp_Command: 'pay',
    vnp_TmnCode: process.env.VNPAY_TMN_CODE!,
    vnp_Locale: 'vn',
    vnp_CurrCode: 'VND',
    vnp_TxnRef: params.orderId,
    vnp_OrderInfo: params.orderInfo,
    vnp_OrderType: 'other',
    vnp_Amount: params.amount * 100,
    vnp_ReturnUrl: params.returnUrl,
    vnp_IpAddr: params.ipAddr,
    vnp_CreateDate: createDate,
  }

  vnpParams = Object.fromEntries(
    Object.entries(vnpParams).sort(([a], [b]) => a.localeCompare(b))
  )

  const signData = qs.stringify(vnpParams, { encode: false })
  const hmac = crypto.createHmac('sha512', process.env.VNPAY_HASH_SECRET!)
  const secureHash = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex')

  return `${process.env.VNPAY_URL}?${signData}&vnp_SecureHash=${secureHash}`
}

export function verifyVNPayReturn(query: Record<string, string>): boolean {
  const { vnp_SecureHash, vnp_SecureHashType, ...params } = query
  const sorted = Object.fromEntries(
    Object.entries(params).sort(([a], [b]) => a.localeCompare(b))
  )
  const signData = qs.stringify(sorted, { encode: false })
  const hmac = crypto.createHmac('sha512', process.env.VNPAY_HASH_SECRET!)
  const computed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex')
  return computed === vnp_SecureHash
}
