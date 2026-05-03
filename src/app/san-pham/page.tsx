import type { Metadata } from 'next'
import ProductCard from '@/components/product/ProductCard'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Tất Cả Sản Phẩm',
  description: 'Khám phá toàn bộ bộ sưu tập nội thất NORVA – sofa, bàn ghế, tủ kệ Scandinavian chất lượng cao.',
}

export default async function ProductsPage() {
  let products: any[] = []
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('products')
      .select('*, product_variants(*)')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    products = data ?? []
  } catch { /* fallback to empty */ }

  return (
    <div style={{ padding: '48px 0', minHeight: '60vh' }}>
      <div className="container">
        <div style={{ marginBottom: 48 }}>
          <span className="tag">Bộ Sưu Tập</span>
          <h1 style={{ fontSize: '2rem' }}>Tất Cả Sản Phẩm</h1>
        </div>
        {products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--mid)' }}>
            <p>Chưa có sản phẩm. Hãy kết nối Supabase và seed dữ liệu.</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
