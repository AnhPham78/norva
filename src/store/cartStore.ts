'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createClient } from '@/lib/supabase/client'
import { formatVND } from '@/lib/utils/currency'

export interface CartItem {
  dbId?: string
  productId: string
  variantId: string | null
  name: string
  variantName: string | null
  price: number
  image: string
  quantity: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  isSyncing: boolean
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
  removeItem: (productId: string, variantId: string | null) => void
  updateQty: (productId: string, variantId: string | null, qty: number) => void
  clearCart: () => void
  openDrawer: () => void
  closeDrawer: () => void
  syncToSupabase: (userId: string) => Promise<void>
  loadFromSupabase: (userId: string) => Promise<void>
  get total(): number
  get itemCount(): number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      isSyncing: false,

      get total() {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0)
      },

      get itemCount() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0)
      },

      addItem: (item) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === item.productId && i.variantId === item.variantId
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId && i.variantId === item.variantId
                  ? { ...i, quantity: i.quantity + (item.quantity ?? 1) }
                  : i
              ),
              isOpen: true,
            }
          }
          return {
            items: [...state.items, { ...item, quantity: item.quantity ?? 1 }],
            isOpen: true,
          }
        })
      },

      removeItem: (productId, variantId) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId)
          ),
        }))
      },

      updateQty: (productId, variantId, qty) => {
        if (qty <= 0) {
          get().removeItem(productId, variantId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && i.variantId === variantId
              ? { ...i, quantity: qty }
              : i
          ),
        }))
      },

      clearCart: () => set({ items: [] }),
      openDrawer: () => set({ isOpen: true }),
      closeDrawer: () => set({ isOpen: false }),

      syncToSupabase: async (userId) => {
        const supabase = createClient()
        const items = get().items
        if (items.length === 0) return

        set({ isSyncing: true })
        try {
          for (const item of items) {
            await (supabase as any).from('cart_items').upsert({
              user_id: userId,
              product_id: item.productId,
              variant_id: item.variantId,
              quantity: item.quantity,
            }, { onConflict: 'user_id,product_id,variant_id' })
          }
        } finally {
          set({ isSyncing: false })
        }
      },

      loadFromSupabase: async (userId) => {
        const supabase = createClient()
        set({ isSyncing: true })
        try {
          const { data } = await supabase
            .from('cart_items')
            .select('*, product:products(name, images, base_price), variant:product_variants(name, price_delta)')
            .eq('user_id', userId)

          if (!data) return

          const items: CartItem[] = data.map((row: any) => ({
            dbId: row.id,
            productId: row.product_id,
            variantId: row.variant_id,
            name: row.product?.name ?? '',
            variantName: row.variant?.name ?? null,
            price: (row.product?.base_price ?? 0) + (row.variant?.price_delta ?? 0),
            image: row.product?.images?.[0] ?? '',
            quantity: row.quantity,
          }))

          set({ items })
        } finally {
          set({ isSyncing: false })
        }
      },
    }),
    {
      name: 'norva-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
)

export const formatCartTotal = (total: number) => formatVND(total)
