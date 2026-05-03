import Link from 'next/link'
import Image from 'next/image'
import type { Database } from '@/lib/types/database.types'

type Category = Database['public']['Tables']['categories']['Row']

interface Props {
  categories: Category[]
}

const fallbackCategories = [
  { id: '1', name: 'Phòng Khách', slug: 'phong-khach', image_url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80', description: '128 sản phẩm', position: 1, created_at: '' },
  { id: '2', name: 'Phòng Ngủ', slug: 'phong-ngu', image_url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80', description: '96 sản phẩm', position: 2, created_at: '' },
  { id: '3', name: 'Phòng Ăn', slug: 'phong-an', image_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', description: '74 sản phẩm', position: 3, created_at: '' },
  { id: '4', name: 'Văn Phòng', slug: 'van-phong', image_url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80', description: '52 sản phẩm', position: 4, created_at: '' },
]

export default function CategoriesSection({ categories }: Props) {
  const cats = categories.length > 0 ? categories : fallbackCategories

  return (
    <section id="collections" aria-labelledby="cat-title">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="tag">Danh Mục</span>
          <h2 id="cat-title">Mua Sắm Theo Không Gian</h2>
        </div>
        <div className="categories-grid">
          {cats.map((cat) => (
            <Link key={cat.id} href={`/danh-muc/${cat.slug}`} className="category-card" aria-label={cat.name}>
              {cat.image_url && (
                <Image
                  src={cat.image_url}
                  alt={cat.name}
                  fill
                  style={{ objectFit: 'cover' }}
                  unoptimized
                />
              )}
              <div className="category-overlay" />
              <div className="category-info">
                <h3>{cat.name}</h3>
                {cat.description && <span>{cat.description}</span>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
