'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import { formatVND } from '@/lib/utils/currency'
import type { Database } from '@/lib/types/database.types'

type Product = Database['public']['Tables']['products']['Row'] & {
  product_variants: Database['public']['Tables']['product_variants']['Row'][]
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCartStore()
  const [selectedVariant, setSelectedVariant] = useState(
    product.product_variants?.[0] ?? null
  )

  const price = product.base_price + (selectedVariant?.price_delta ?? 0)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      productId: product.id,
      variantId: selectedVariant?.id ?? null,
      name: product.name,
      variantName: selectedVariant?.name ?? null,
      price,
      image: product.images[0] ?? '',
    })
  }

  return (
    <article className="product-card" itemScope itemType="https://schema.org/Product">
      <Link href={`/san-pham/${product.slug}`}>
        <div className="product-image">
          {product.images[0] && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              style={{ objectFit: 'cover' }}
              unoptimized
              itemProp="image"
            />
          )}
          {product.badge === 'new' && <span className="product-badge-new">Mới</span>}
          {product.badge === 'sale' && <span className="product-badge-sale">Sale</span>}
          <div className="product-actions">
            <button onClick={handleAddToCart} aria-label={`Thêm ${product.name} vào giỏ hàng`}>
              + Thêm Vào Giỏ
            </button>
          </div>
        </div>
        <h3 className="product-name" itemProp="name">{product.name}</h3>
        <div className="product-price">
          <span className="price-current" itemProp="price" content={String(price)}>
            {formatVND(price)}
          </span>
          {product.compare_price && (
            <span className="price-original">{formatVND(product.compare_price)}</span>
          )}
        </div>
        {product.product_variants && product.product_variants.length > 0 && (
          <div className="product-colors">
            {product.product_variants.map((v) => (
              <span
                key={v.id}
                className="color-dot"
                style={{
                  background: v.color_hex ?? 'var(--mid)',
                  outline: selectedVariant?.id === v.id ? '2px solid var(--charcoal)' : 'none',
                  outlineOffset: 2,
                }}
                title={v.name}
                onClick={(e) => { e.preventDefault(); setSelectedVariant(v) }}
              />
            ))}
          </div>
        )}
      </Link>
    </article>
  )
}
