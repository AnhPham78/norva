import Link from 'next/link'
import ProductCard from '@/components/product/ProductCard'
import type { Database } from '@/lib/types/database.types'

type Product = Database['public']['Tables']['products']['Row'] & {
  product_variants: Database['public']['Tables']['product_variants']['Row'][]
}

interface Props {
  products: Product[]
}

const fallbackProducts = [
  {
    id: '1', name: 'Sofa Oslo 3 Chỗ', slug: 'sofa-oslo-3-cho',
    base_price: 18900000, compare_price: null,
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80'],
    badge: 'new' as const, is_featured: true, is_active: true,
    category_id: null, description: null, stock_count: 15, metadata: {},
    created_at: '', updated_at: '',
    product_variants: [
      { id: 'v1', product_id: '1', name: 'Linen Beige', color_hex: '#C4B5A0', price_delta: 0, stock_count: 8, sku: null, position: 1, created_at: '' },
      { id: 'v2', product_id: '1', name: 'Sage Green', color_hex: '#7D8F8C', price_delta: 500000, stock_count: 4, sku: null, position: 2, created_at: '' },
      { id: 'v3', product_id: '1', name: 'Charcoal', color_hex: '#3D3D3D', price_delta: 500000, stock_count: 3, sku: null, position: 3, created_at: '' },
    ],
  },
  {
    id: '2', name: 'Bàn Cà Phê Bergen', slug: 'ban-ca-phe-bergen',
    base_price: 7200000, compare_price: 9000000,
    images: ['https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&q=80'],
    badge: 'sale' as const, is_featured: true, is_active: true,
    category_id: null, description: null, stock_count: 22, metadata: {},
    created_at: '', updated_at: '',
    product_variants: [
      { id: 'v4', product_id: '2', name: 'Walnut', color_hex: '#A0785A', price_delta: 0, stock_count: 14, sku: null, position: 1, created_at: '' },
      { id: 'v5', product_id: '2', name: 'Oak Natural', color_hex: '#E8D5B0', price_delta: 0, stock_count: 8, sku: null, position: 2, created_at: '' },
    ],
  },
  {
    id: '3', name: 'Ghế Ăn Stockholm', slug: 'ghe-an-stockholm',
    base_price: 3600000, compare_price: null,
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80&sat=-30'],
    badge: null, is_featured: true, is_active: true,
    category_id: null, description: null, stock_count: 40, metadata: {},
    created_at: '', updated_at: '',
    product_variants: [],
  },
  {
    id: '4', name: 'Tủ Kệ Lund 3 Tầng', slug: 'tu-ke-lund-3-tang',
    base_price: 12400000, compare_price: null,
    images: ['https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=500&q=80'],
    badge: 'new' as const, is_featured: true, is_active: true,
    category_id: null, description: null, stock_count: 10, metadata: {},
    created_at: '', updated_at: '',
    product_variants: [],
  },
]

export default function ProductsSection({ products }: Props) {
  const items = products.length > 0 ? products : fallbackProducts

  return (
    <section id="products" style={{ background: 'var(--cream)' }} aria-labelledby="prod-title">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="tag">Nổi Bật</span>
            <h2 id="prod-title">Sản Phẩm Bán Chạy</h2>
          </div>
          <Link href="/san-pham" className="btn btn-outline">Xem Tất Cả</Link>
        </div>
        <div className="products-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      </div>
    </section>
  )
}
