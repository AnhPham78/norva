import crypto from 'crypto'

interface MoMoParams {
  orderId: string
  orderNumber: string
  amount: number
  orderInfo: string
  redirectUrl: string
  ipnUrl: string
}

export function createMoMoPaymentRequest(params: MoMoParams) {
  const partnerCode = process.env.MOMO_PARTNER_CODE!
  const accessKey = process.env.MOMO_ACCESS_KEY!
  const secretKey = process.env.MOMO_SECRET_KEY!
  const endpoint = process.env.MOMO_ENDPOINT!

  const requestId = `${params.orderId}-${Date.now()}`
  const requestType = 'captureWallet'
  const extraData = ''

  const rawSignature = [
    `accessKey=${accessKey}`,
    `amount=${params.amount}`,
    `extraData=${extraData}`,
    `ipnUrl=${params.ipnUrl}`,
    `orderId=${params.orderId}`,
    `orderInfo=${params.orderInfo}`,
    `partnerCode=${partnerCode}`,
    `redirectUrl=${params.redirectUrl}`,
    `requestId=${requestId}`,
    `requestType=${requestType}`,
  ].join('&')

  const signature = crypto.createHmac('sha256', secretKey).update(rawSignature).digest('hex')

  return {
    endpoint,
    body: {
      partnerCode,
      partnerName: 'NORVA Furniture',
      storeId: 'norva_main',
      requestId,
      amount: params.amount,
      orderId: params.orderId,
      orderInfo: params.orderInfo,
      redirectUrl: params.redirectUrl,
      ipnUrl: params.ipnUrl,
      lang: 'vi',
      requestType,
      autoCapture: true,
      extraData,
      signature,
    },
  }
}

export function verifyMoMoSignature(params: Record<string, string | number>, secretKey: string): boolean {
  const { signature: receivedSig, ...rest } = params as any
  const sorted = Object.entries(rest).sort(([a], [b]) => a.localeCompare(b))
  const rawSig = sorted.map(([k, v]) => `${k}=${v}`).join('&')
  const computed = crypto.createHmac('sha256', secretKey).update(rawSig).digest('hex')
  return computed === receivedSig
}
