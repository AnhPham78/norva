import HeroSection from '@/components/home/HeroSection'
import MarqueeSection from '@/components/home/MarqueeSection'
import CategoriesSection from '@/components/home/CategoriesSection'
import ProductsSection from '@/components/home/ProductsSection'
import BannerAbout from '@/components/home/BannerAbout'
import WhyUsSection from '@/components/home/WhyUsSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import NewsletterSection from '@/components/home/NewsletterSection'

async function getHomeData() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return { categories: [], featuredProducts: [] }
  }
  try {
    const { createClient } = await import('@/lib/supabase/server')
    const supabase = await createClient()
    const [{ data: categories }, { data: featuredProducts }] = await Promise.all([
      supabase.from('categories').select('*').order('position'),
      supabase
        .from('products')
        .select('*, product_variants(*)')
        .eq('is_featured', true)
        .eq('is_active', true)
        .limit(4),
    ])
    return { categories: categories ?? [], featuredProducts: featuredProducts ?? [] }
  } catch {
    return { categories: [], featuredProducts: [] }
  }
}

export const revalidate = 3600

export default async function HomePage() {
  const { categories, featuredProducts } = await getHomeData()

  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <CategoriesSection categories={categories} />
      <ProductsSection products={featuredProducts as any} />
      <BannerAbout />
      <WhyUsSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  )
}
