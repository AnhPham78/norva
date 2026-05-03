export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          phone: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          phone?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          full_name?: string | null
          phone?: string | null
          avatar_url?: string | null
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          image_url: string | null
          position: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          image_url?: string | null
          position?: number
          created_at?: string
        }
        Update: {
          name?: string
          slug?: string
          description?: string | null
          image_url?: string | null
          position?: number
        }
      }
      products: {
        Row: {
          id: string
          category_id: string | null
          name: string
          slug: string
          description: string | null
          base_price: number
          compare_price: number | null
          images: string[]
          badge: 'new' | 'sale' | null
          is_featured: boolean
          is_active: boolean
          stock_count: number
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          category_id?: string | null
          name: string
          slug: string
          description?: string | null
          base_price: number
          compare_price?: number | null
          images?: string[]
          badge?: 'new' | 'sale' | null
          is_featured?: boolean
          is_active?: boolean
          stock_count?: number
          metadata?: Json
        }
        Update: {
          category_id?: string | null
          name?: string
          slug?: string
          description?: string | null
          base_price?: number
          compare_price?: number | null
          images?: string[]
          badge?: 'new' | 'sale' | null
          is_featured?: boolean
          is_active?: boolean
          stock_count?: number
          metadata?: Json
        }
      }
      product_variants: {
        Row: {
          id: string
          product_id: string
          name: string
          color_hex: string | null
          price_delta: number
          stock_count: number
          sku: string | null
          position: number
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          name: string
          color_hex?: string | null
          price_delta?: number
          stock_count?: number
          sku?: string | null
          position?: number
        }
        Update: {
          name?: string
          color_hex?: string | null
          price_delta?: number
          stock_count?: number
          sku?: string | null
          position?: number
        }
      }
      addresses: {
        Row: {
          id: string
          user_id: string
          full_name: string
          phone: string
          address_line: string
          ward: string
          district: string
          province: string
          is_default: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          full_name: string
          phone: string
          address_line: string
          ward: string
          district: string
          province: string
          is_default?: boolean
        }
        Update: {
          full_name?: string
          phone?: string
          address_line?: string
          ward?: string
          district?: string
          province?: string
          is_default?: boolean
        }
      }
      cart_items: {
        Row: {
          id: string
          user_id: string
          product_id: string
          variant_id: string | null
          quantity: number
          added_at: string
        }
        Insert: {
          id?: string
          user_id: string
          product_id: string
          variant_id?: string | null
          quantity?: number
        }
        Update: {
          quantity?: number
        }
      }
      orders: {
        Row: {
          id: string
          order_number: string
          user_id: string | null
          shipping_name: string
          shipping_phone: string
          shipping_address: string
          shipping_ward: string
          shipping_district: string
          shipping_province: string
          subtotal: number
          shipping_fee: number
          discount: number
          total: number
          payment_method: 'stripe' | 'momo' | 'vnpay' | 'cod'
          payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
          payment_ref: string | null
          status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_number: string
          user_id?: string | null
          shipping_name: string
          shipping_phone: string
          shipping_address: string
          shipping_ward: string
          shipping_district: string
          shipping_province: string
          subtotal: number
          shipping_fee?: number
          discount?: number
          total: number
          payment_method: 'stripe' | 'momo' | 'vnpay' | 'cod'
          payment_status?: 'pending' | 'paid' | 'failed' | 'refunded'
          payment_ref?: string | null
          status?: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          notes?: string | null
        }
        Update: {
          payment_status?: 'pending' | 'paid' | 'failed' | 'refunded'
          payment_ref?: string | null
          status?: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string | null
          variant_id: string | null
          product_name: string
          variant_name: string | null
          unit_price: number
          quantity: number
          subtotal: number
          product_image: string | null
        }
        Insert: {
          id?: string
          order_id: string
          product_id?: string | null
          variant_id?: string | null
          product_name: string
          variant_name?: string | null
          unit_price: number
          quantity: number
          subtotal: number
          product_image?: string | null
        }
        Update: Record<string, never>
      }
      newsletter_subscribers: {
        Row: {
          id: string
          email: string
          source: string | null
          subscribed_at: string
        }
        Insert: {
          id?: string
          email: string
          source?: string | null
        }
        Update: Record<string, never>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
