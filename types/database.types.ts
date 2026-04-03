export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      gallery_items: {
        Row: {
          id: string
          title: string | null
          category: 'wedding' | 'corporate' | 'birthday' | 'celebrity' | 'sadya' | 'other' | null
          image_url: string
          video_url: string | null
          display_order: number | null
          is_featured: boolean | null
          created_at: string | null
        }
        Insert: {
          id?: string
          title?: string | null
          category?: 'wedding' | 'corporate' | 'birthday' | 'celebrity' | 'sadya' | 'other' | null
          image_url: string
          video_url?: string | null
          display_order?: number | null
          is_featured?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          title?: string | null
          category?: 'wedding' | 'corporate' | 'birthday' | 'celebrity' | 'sadya' | 'other' | null
          image_url?: string
          video_url?: string | null
          display_order?: number | null
          is_featured?: boolean | null
          created_at?: string | null
        }
      }
      menu_items: {
        Row: {
          id: string
          name: string
          description: string | null
          category: 'starter' | 'main_course' | 'biriyani' | 'dessert' | 'live_counter' | 'beverage' | null
          image_url: string | null
          dietary_tag: 'veg' | 'non_veg' | 'jain' | null
          is_available: boolean | null
          display_order: number | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          category?: 'starter' | 'main_course' | 'biriyani' | 'dessert' | 'live_counter' | 'beverage' | null
          image_url?: string | null
          dietary_tag?: 'veg' | 'non_veg' | 'jain' | null
          is_available?: boolean | null
          display_order?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          category?: 'starter' | 'main_course' | 'biriyani' | 'dessert' | 'live_counter' | 'beverage' | null
          image_url?: string | null
          dietary_tag?: 'veg' | 'non_veg' | 'jain' | null
          is_available?: boolean | null
          display_order?: number | null
          created_at?: string | null
        }
      }
      packages: {
        Row: {
          id: string
          name: string
          tier: 'silver' | 'gold' | 'platinum' | null
          description: string | null
          items_included: string[] | null
          cta_label: string | null
          is_active: boolean | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          tier?: 'silver' | 'gold' | 'platinum' | null
          description?: string | null
          items_included?: string[] | null
          cta_label?: string | null
          is_active?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          tier?: 'silver' | 'gold' | 'platinum' | null
          description?: string | null
          items_included?: string[] | null
          cta_label?: string | null
          is_active?: boolean | null
          created_at?: string | null
        }
      }
      services: {
        Row: {
          id: string
          name: string
          slug: string | null
          description: string | null
          image_url: string | null
          included_items: string[] | null
          display_order: number | null
          is_active: boolean | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          slug?: string | null
          description?: string | null
          image_url?: string | null
          included_items?: string[] | null
          display_order?: number | null
          is_active?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          slug?: string | null
          description?: string | null
          image_url?: string | null
          included_items?: string[] | null
          display_order?: number | null
          is_active?: boolean | null
          created_at?: string | null
        }
      }
      testimonials: {
        Row: {
          id: string
          client_name: string
          event_type: string | null
          rating: number | null
          quote: string
          video_url: string | null
          is_approved: boolean | null
          is_featured: boolean | null
          event_date: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          client_name: string
          event_type?: string | null
          rating?: number | null
          quote: string
          video_url?: string | null
          is_approved?: boolean | null
          is_featured?: boolean | null
          event_date?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          client_name?: string
          event_type?: string | null
          rating?: number | null
          quote?: string
          video_url?: string | null
          is_approved?: boolean | null
          is_featured?: boolean | null
          event_date?: string | null
          created_at?: string | null
        }
      }
      inquiries: {
        Row: {
          id: string
          name: string
          phone: string
          event_type: string | null
          event_date: string | null
          guest_count: number | null
          message: string | null
          is_read: boolean | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          phone: string
          event_type?: string | null
          event_date?: string | null
          guest_count?: number | null
          message?: string | null
          is_read?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          phone?: string
          event_type?: string | null
          event_date?: string | null
          guest_count?: number | null
          message?: string | null
          is_read?: boolean | null
          created_at?: string | null
        }
      }
      job_listings: {
        Row: {
          id: string
          title: string
          employment_type: 'full_time' | 'part_time' | 'contract' | null
          location: string | null
          description: string | null
          requirements: string[] | null
          is_active: boolean | null
          created_at: string | null
        }
        Insert: {
          id?: string
          title: string
          employment_type?: 'full_time' | 'part_time' | 'contract' | null
          location?: string | null
          description?: string | null
          requirements?: string[] | null
          is_active?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          employment_type?: 'full_time' | 'part_time' | 'contract' | null
          location?: string | null
          description?: string | null
          requirements?: string[] | null
          is_active?: boolean | null
          created_at?: string | null
        }
      }
      site_settings: {
        Row: {
          key: string
          value: string | null
          updated_at: string | null
        }
        Insert: {
          key: string
          value?: string | null
          updated_at?: string | null
        }
        Update: {
          key?: string
          value?: string | null
          updated_at?: string | null
        }
      }
      team_members: {
        Row: {
          id: string
          name: string
          role: string | null
          bio: string | null
          image_url: string | null
          display_order: number | null
          is_active: boolean | null
        }
        Insert: {
          id?: string
          name: string
          role?: string | null
          bio?: string | null
          image_url?: string | null
          display_order?: number | null
          is_active?: boolean | null
        }
        Update: {
          id?: string
          name?: string
          role?: string | null
          bio?: string | null
          image_url?: string | null
          display_order?: number | null
          is_active?: boolean | null
        }
      }
    }
  }
}
