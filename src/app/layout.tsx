import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? 'https://norva.vn'),
  title: {
    default: 'NORVA – Nội Thất Hiện Đại, Tối Giản',
    template: '%s | NORVA Furniture',
  },
  description: 'NORVA – Nội thất Scandinavian hiện đại, tối giản. Sofa, bàn ghế, tủ kệ chất lượng cao. Giao hàng toàn quốc, bảo hành 5 năm.',
  keywords: ['nội thất', 'sofa', 'bàn ghế', 'tủ kệ', 'nội thất hiện đại', 'nội thất tối giản', 'NORVA'],
  authors: [{ name: 'NORVA Furniture' }],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://norva.vn',
    siteName: 'NORVA Furniture',
    title: 'NORVA – Nội Thất Hiện Đại, Tối Giản',
    description: 'Khám phá bộ sưu tập nội thất Scandinavian thuần khiết. Chất lượng cao, thiết kế tinh tế.',
    images: [{ url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200', width: 1200, height: 630, alt: 'NORVA Furniture' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NORVA – Nội Thất Hiện Đại',
    description: 'Bộ sưu tập nội thất Scandinavian. Chất lượng cao, tối giản.',
  },
  robots: { index: true, follow: true },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'FurnitureStore',
  name: 'NORVA Furniture',
  description: 'Nội thất hiện đại, tối giản phong cách Scandinavian',
  url: 'https://norva.vn',
  telephone: '+84-28-1234-5678',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Nguyễn Huệ',
    addressLocality: 'Quận 1',
    addressRegion: 'TP. Hồ Chí Minh',
    addressCountry: 'VN',
  },
  priceRange: '$$',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
