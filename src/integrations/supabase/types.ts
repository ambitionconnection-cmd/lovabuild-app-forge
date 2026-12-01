export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      admin_notification_preferences: {
        Row: {
          admin_id: string
          created_at: string
          email: string
          id: string
          is_active: boolean
          notify_brand_requests: boolean
          notify_contact_messages: boolean
          notify_new_signups: boolean
          notify_pending_posts: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          created_at?: string
          email: string
          id?: string
          is_active?: boolean
          notify_brand_requests?: boolean
          notify_contact_messages?: boolean
          notify_new_signups?: boolean
          notify_pending_posts?: boolean
          updated_at?: string
        }
        Update: {
          admin_id?: string
          created_at?: string
          email?: string
          id?: string
          is_active?: boolean
          notify_brand_requests?: boolean
          notify_contact_messages?: boolean
          notify_new_signups?: boolean
          notify_pending_posts?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      affiliate_analytics: {
        Row: {
          created_at: string
          drop_id: string
          event_type: string
          id: string
          ip_address: string | null
          referrer: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          drop_id: string
          event_type: string
          id?: string
          ip_address?: string | null
          referrer?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          drop_id?: string
          event_type?: string
          id?: string
          ip_address?: string | null
          referrer?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_analytics_drop_id_fkey"
            columns: ["drop_id"]
            isOneToOne: false
            referencedRelation: "affiliate_analytics_summary"
            referencedColumns: ["drop_id"]
          },
          {
            foreignKeyName: "affiliate_analytics_drop_id_fkey"
            columns: ["drop_id"]
            isOneToOne: false
            referencedRelation: "drops"
            referencedColumns: ["id"]
          },
        ]
      }
      ambassador_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          max_uses: number
          note: string | null
          pro_duration_days: number | null
          uses_count: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          max_uses?: number
          note?: string | null
          pro_duration_days?: number | null
          uses_count?: number
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          max_uses?: number
          note?: string | null
          pro_duration_days?: number | null
          uses_count?: number
        }
        Relationships: []
      }
      app_events: {
        Row: {
          created_at: string
          event_name: string
          id: string
          is_authenticated: boolean
          metadata: Json | null
          session_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          is_authenticated?: boolean
          metadata?: Json | null
          session_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          is_authenticated?: boolean
          metadata?: Json | null
          session_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      brand_radar_items: {
        Row: {
          brand_id: string
          created_at: string
          id: string
          published_at: string | null
          source_name: string | null
          source_url: string
          summary: string | null
          thumbnail_url: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          created_at?: string
          id?: string
          published_at?: string | null
          source_name?: string | null
          source_url: string
          summary?: string | null
          thumbnail_url?: string | null
          title: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          id?: string
          published_at?: string | null
          source_name?: string | null
          source_url?: string
          summary?: string | null
          thumbnail_url?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_radar_items_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_requests: {
        Row: {
          admin_note: string | null
          brand_name: string
          created_at: string
          id: string
          post_id: string | null
          requested_by: string
          resolved_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          brand_name: string
          created_at?: string
          id?: string
          post_id?: string | null
          requested_by: string
          resolved_at?: string | null
          status?: string
        }
        Update: {
          admin_note?: string | null
          brand_name?: string
          created_at?: string
          id?: string
          post_id?: string | null
          requested_by?: string
          resolved_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_requests_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "street_spotted_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      brands: {
        Row: {
          affiliate_url: string | null
          banner_url: string | null
          brand_tier: Database["public"]["Enums"]["brand_tier"]
          category: Database["public"]["Enums"]["category_type"] | null
          country: string | null
          created_at: string | null
          description: string | null
          history: string | null
          id: string
          instagram_url: string | null
          is_active: boolean | null
          is_west_indies: boolean
          logo_url: string | null
          name: string
          official_website: string | null
          slug: string
          tiktok_url: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          affiliate_url?: string | null
          banner_url?: string | null
          brand_tier?: Database["public"]["Enums"]["brand_tier"]
          category?: Database["public"]["Enums"]["category_type"] | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          history?: string | null
          id?: string
          instagram_url?: string | null
          is_active?: boolean | null
          is_west_indies?: boolean
          logo_url?: string | null
          name: string
          official_website?: string | null
          slug: string
          tiktok_url?: string | null
          updated_at?: string | null
        }
        Update: {
          affiliate_url?: string | null
          banner_url?: string | null
          brand_tier?: Database["public"]["Enums"]["brand_tier"]
          category?: Database["public"]["Enums"]["category_type"] | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          history?: string | null
          id?: string
          instagram_url?: string | null
          is_active?: boolean | null
          is_west_indies?: boolean
          logo_url?: string | null
          name?: string
          official_website?: string | null
          slug?: string
          tiktok_url?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      code_redemptions: {
        Row: {
          code_id: string
          id: string
          redeemed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_id: string
          id?: string
          redeemed_at?: string
          user_id: string
        }
        Update: {
          code_id?: string
          id?: string
          redeemed_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "code_redemptions_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "ambassador_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      collections: {
        Row: {
          brand_ids: string[]
          cover_image_url: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_ids?: string[]
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          brand_ids?: string[]
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string | null
          email: string
          id: string
          inquiry_type: string
          is_resolved: boolean | null
          message: string
          name: string
          subject: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          inquiry_type: string
          is_resolved?: boolean | null
          message: string
          name: string
          subject?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          inquiry_type?: string
          is_resolved?: boolean | null
          message?: string
          name?: string
          subject?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      drops: {
        Row: {
          affiliate_link: string | null
          brand_id: string | null
          created_at: string | null
          description: string | null
          discount_code: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          is_pro_exclusive: boolean | null
          product_images: string[] | null
          release_date: string
          shop_id: string | null
          slug: string
          status: Database["public"]["Enums"]["drop_status"] | null
          title: string
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          affiliate_link?: string | null
          brand_id?: string | null
          created_at?: string | null
          description?: string | null
          discount_code?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_pro_exclusive?: boolean | null
          product_images?: string[] | null
          release_date: string
          shop_id?: string | null
          slug: string
          status?: Database["public"]["Enums"]["drop_status"] | null
          title: string
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          affiliate_link?: string | null
          brand_id?: string | null
          created_at?: string | null
          description?: string | null
          discount_code?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_pro_exclusive?: boolean | null
          product_images?: string[] | null
          release_date?: string
          shop_id?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["drop_status"] | null
          title?: string
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "drops_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drops_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drops_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops_public"
            referencedColumns: ["id"]
          },
        ]
      }
      email_analytics: {
        Row: {
          created_at: string
          email_type: string
          event_type: string
          id: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_type: string
          event_type: string
          id?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          created_at?: string
          email_type?: string
          event_type?: string
          id?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      featured_brands: {
        Row: {
          brand_id: string
          created_at: string
          description: string | null
          end_date: string
          id: string
          is_active: boolean
          start_date: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          created_at?: string
          description?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          start_date?: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          description?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "featured_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      ip_login_attempts: {
        Row: {
          attempts: number
          created_at: string
          id: string
          ip_address: string
          last_attempt: string
          locked_until: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          id?: string
          ip_address: string
          last_attempt?: string
          locked_until?: string | null
        }
        Update: {
          attempts?: number
          created_at?: string
          id?: string
          ip_address?: string
          last_attempt?: string
          locked_until?: string | null
        }
        Relationships: []
      }
      login_attempts: {
        Row: {
          attempts: number
          created_at: string
          email: string
          id: string
          last_attempt: string
          locked_until: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          email: string
          id?: string
          last_attempt?: string
          locked_until?: string | null
        }
        Update: {
          attempts?: number
          created_at?: string
          email?: string
          id?: string
          last_attempt?: string
          locked_until?: string | null
        }
        Relationships: []
      }
      notification_history: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          message: string
          metadata: Json | null
          notification_type: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          message: string
          metadata?: Json | null
          notification_type: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          message?: string
          metadata?: Json | null
          notification_type?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      page_views: {
        Row: {
          id: string
          is_authenticated: boolean
          page_name: string
          session_id: string
          user_id: string | null
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_authenticated?: boolean
          page_name: string
          session_id: string
          user_id?: string | null
          viewed_at?: string
        }
        Update: {
          id?: string
          is_authenticated?: boolean
          page_name?: string
          session_id?: string
          user_id?: string | null
          viewed_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          display_name: string | null
          id: string
          instagram_handle: string | null
          is_founding_member: boolean
          is_pro: boolean | null
          notification_preferences: Json | null
          pro_expires_at: string | null
          show_email: boolean
          show_instagram: boolean
          show_tiktok: boolean
          tiktok_handle: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string | null
          id: string
          instagram_handle?: string | null
          is_founding_member?: boolean
          is_pro?: boolean | null
          notification_preferences?: Json | null
          pro_expires_at?: string | null
          show_email?: boolean
          show_instagram?: boolean
          show_tiktok?: boolean
          tiktok_handle?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string
          instagram_handle?: string | null
          is_founding_member?: boolean
          is_pro?: boolean | null
          notification_preferences?: Json | null
          pro_expires_at?: string | null
          show_email?: boolean
          show_instagram?: boolean
          show_tiktok?: boolean
          tiktok_handle?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      promoter_campaigns: {
        Row: {
          city: string
          created_at: string
          daily_cap: number
          end_date: string | null
          id: string
          promoter_id: string
          rate_post_signin: number
          rate_signin: number
          rate_visit: number
          start_date: string
          status: string
          target_signins: number
          target_visits: number
          total_payout: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          city: string
          created_at?: string
          daily_cap?: number
          end_date?: string | null
          id?: string
          promoter_id: string
          rate_post_signin?: number
          rate_signin?: number
          rate_visit?: number
          start_date?: string
          status?: string
          target_signins?: number
          target_visits?: number
          total_payout?: number
          updated_at?: string
        }
        Update: {
          city?: string
          created_at?: string
          daily_cap?: number
          end_date?: string | null
          id?: string
          promoter_id?: string
          rate_post_signin?: number
          rate_signin?: number
          rate_visit?: number
          start_date?: string
          status?: string
          target_signins?: number
          target_visits?: number
          total_payout?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "promoter_campaigns_promoter_id_fkey"
            columns: ["promoter_id"]
            isOneToOne: false
            referencedRelation: "promoters"
            referencedColumns: ["id"]
          },
        ]
      }
      promoter_visits: {
        Row: {
          capped: boolean
          duplicate: boolean
          id: string
          ip_hash: string | null
          post_campaign: boolean
          promoter_id: string
          qualified: boolean
          session_id: string
          signed_in: boolean
          signed_in_at: string | null
          user_id: string | null
          visited_at: string
        }
        ComputedFields: never
        Insert: {
          capped?: boolean
          duplicate?: boolean
          id?: string
          ip_hash?: string | null
          post_campaign?: boolean
          promoter_id: string
          qualified?: boolean
          session_id: string
          signed_in?: boolean
          signed_in_at?: string | null
          user_id?: string | null
          visited_at?: string
        }
        Update: {
          capped?: boolean
          duplicate?: boolean
          id?: string
          ip_hash?: string | null
          post_campaign?: boolean
          promoter_id?: string
          qualified?: boolean
          session_id?: string
          signed_in?: boolean
          signed_in_at?: string | null
          user_id?: string | null
          visited_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "promoter_visits_promoter_id_fkey"
            columns: ["promoter_id"]
            isOneToOne: false
            referencedRelation: "promoters"
            referencedColumns: ["id"]
          },
        ]
      }
      promoters: {
        Row: {
          active: boolean
          city: string
          code: string
          created_at: string
          id: string
          name: string
          paid_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          city: string
          code: string
          created_at?: string
          id?: string
          name: string
          paid_at?: string | null
        }
        Update: {
          active?: boolean
          city?: string
          code?: string
          created_at?: string
          id?: string
          name?: string
          paid_at?: string | null
        }
        Relationships: []
      }
      saved_routes: {
        Row: {
          created_at: string | null
          id: string
          name: string
          stops: NonNullable<Json>
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          stops: NonNullable<Json>
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          stops?: NonNullable<Json>
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      scheduled_audit_exports: {
        Row: {
          admin_email: string
          admin_id: string
          created_at: string
          export_format: string
          filters: Json | null
          id: string
          is_active: boolean | null
          last_run_at: string | null
          schedule_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_email: string
          admin_id: string
          created_at?: string
          export_format: string
          filters?: Json | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          schedule_type: string
          updated_at?: string
        }
        Update: {
          admin_email?: string
          admin_id?: string
          created_at?: string
          export_format?: string
          filters?: Json | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          schedule_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      security_audit_log: {
        Row: {
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
          ip_address: string | null
          performed_by: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          performed_by?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          performed_by?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      shared_routes: {
        Row: {
          code: string
          created_at: string
          created_by: string | null
          id: string
          stops: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by?: string | null
          id?: string
          stops: NonNullable<Json>
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string | null
          id?: string
          stops?: NonNullable<Json>
        }
        Relationships: []
      }
      shop_this_fit_clicks: {
        Row: {
          created_at: string
          id: string
          ip_address: string | null
          item_brand: string
          item_category: string
          item_model: string
          platform: string
          post_id: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_address?: string | null
          item_brand: string
          item_category: string
          item_model: string
          platform: string
          post_id: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip_address?: string | null
          item_brand?: string
          item_category?: string
          item_model?: string
          platform?: string
          post_id?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shop_this_fit_clicks_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "street_spotted_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      shops: {
        Row: {
          address: string
          brand_id: string | null
          category: Database["public"]["Enums"]["category_type"] | null
          city: string
          country: string
          created_at: string | null
          description: string | null
          email: string | null
          id: string
          image_url: string | null
          instagram_url: string | null
          is_active: boolean | null
          is_unique_shop: boolean | null
          is_west_indies: boolean
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          name: string
          official_site: string | null
          opening_hours: Json | null
          phone: string | null
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          brand_id?: string | null
          category?: Database["public"]["Enums"]["category_type"] | null
          city: string
          country: string
          created_at?: string | null
          description?: string | null
          email?: string | null
          id?: string
          image_url?: string | null
          instagram_url?: string | null
          is_active?: boolean | null
          is_unique_shop?: boolean | null
          is_west_indies?: boolean
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name: string
          official_site?: string | null
          opening_hours?: Json | null
          phone?: string | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          address?: string
          brand_id?: string | null
          category?: Database["public"]["Enums"]["category_type"] | null
          city?: string
          country?: string
          created_at?: string | null
          description?: string | null
          email?: string | null
          id?: string
          image_url?: string | null
          instagram_url?: string | null
          is_active?: boolean | null
          is_unique_shop?: boolean | null
          is_west_indies?: boolean
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name?: string
          official_site?: string | null
          opening_hours?: Json | null
          phone?: string | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shops_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      street_spotted_likes: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "street_spotted_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "street_spotted_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      street_spotted_post_brands: {
        Row: {
          brand_id: string
          id: string
          post_id: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          id?: string
          post_id: string
        }
        Update: {
          brand_id?: string
          id?: string
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "street_spotted_post_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "street_spotted_post_brands_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "street_spotted_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      street_spotted_posts: {
        Row: {
          caption: string | null
          city: string | null
          country: string | null
          created_at: string
          detected_items: Json | null
          id: string
          image_url: string
          instagram_handle: string | null
          is_sponsored: boolean
          status: string
          style_tags: string[]
          tiktok_handle: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          detected_items?: Json | null
          id?: string
          image_url: string
          instagram_handle?: string | null
          is_sponsored?: boolean
          status?: string
          style_tags?: string[]
          tiktok_handle?: string | null
          user_id: string
        }
        Update: {
          caption?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          detected_items?: Json | null
          id?: string
          image_url?: string
          instagram_handle?: string | null
          is_sponsored?: boolean
          status?: string
          style_tags?: string[]
          tiktok_handle?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_drop_reminders: {
        Row: {
          created_at: string | null
          drop_id: string
          id: string
          is_notified: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          drop_id: string
          id?: string
          is_notified?: boolean | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          drop_id?: string
          id?: string
          is_notified?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_drop_reminders_drop_id_fkey"
            columns: ["drop_id"]
            isOneToOne: false
            referencedRelation: "affiliate_analytics_summary"
            referencedColumns: ["drop_id"]
          },
          {
            foreignKeyName: "user_drop_reminders_drop_id_fkey"
            columns: ["drop_id"]
            isOneToOne: false
            referencedRelation: "drops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_drop_reminders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_favorite_brands: {
        Row: {
          brand_id: string
          created_at: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          created_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          brand_id?: string
          created_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorite_brands_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorite_brands_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_favorite_shops: {
        Row: {
          created_at: string | null
          id: string
          shop_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          shop_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          shop_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorite_shops_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorite_shops_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorite_shops_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_follows: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
          id?: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
          id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      visitor_sessions: {
        Row: {
          browser: string | null
          country: string | null
          device_type: string | null
          first_seen: string
          id: string
          is_authenticated: boolean
          last_seen: string
          page_count: number
          referrer: string | null
          session_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          country?: string | null
          device_type?: string | null
          first_seen?: string
          id?: string
          is_authenticated?: boolean
          last_seen?: string
          page_count?: number
          referrer?: string | null
          session_id: string
          user_id?: string | null
        }
        Update: {
          browser?: string | null
          country?: string | null
          device_type?: string | null
          first_seen?: string
          id?: string
          is_authenticated?: boolean
          last_seen?: string
          page_count?: number
          referrer?: string | null
          session_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      affiliate_analytics_summary: {
        Row: {
          affiliate_clicks: number | null
          discount_code_copies: number | null
          drop_id: string | null
          drop_title: string | null
          last_event_at: string | null
          total_events: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      shops_public: {
        Row: {
          address: string | null
          brand_id: string | null
          category: Database["public"]["Enums"]["category_type"] | null
          city: string | null
          country: string | null
          created_at: string | null
          description: string | null
          id: string | null
          image_url: string | null
          instagram_url: string | null
          is_active: boolean | null
          is_unique_shop: boolean | null
          is_west_indies: boolean | null
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          name: string | null
          official_site: string | null
          opening_hours: Json | null
          slug: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          brand_id?: string | null
          category?: Database["public"]["Enums"]["category_type"] | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          image_url?: string | null
          instagram_url?: string | null
          is_active?: boolean | null
          is_unique_shop?: boolean | null
          is_west_indies?: boolean | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name?: string | null
          official_site?: string | null
          opening_hours?: Json | null
          slug?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          brand_id?: string | null
          category?: Database["public"]["Enums"]["category_type"] | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          image_url?: string | null
          instagram_url?: string | null
          is_active?: boolean | null
          is_unique_shop?: boolean | null
          is_west_indies?: boolean | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name?: string | null
          official_site?: string | null
          opening_hours?: Json | null
          slug?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shops_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      cleanup_old_ip_attempts: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_login_attempts: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_current_user_email: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_popular_brands_for_radar: {
        Args: { brand_limit?: number }
        Returns: {
          id: string
          name: string
        }[]
      }
      get_promoter_results: {
        Args: { _code: string }
        Returns: {
          city: string
          conversion_rate: number
          earnings_today: number
          earnings_total: number
          promoter_name: string
          qualified_visits: number
          signins: number
          target_signins: number
          target_visits: number
        }[]
      }
      get_user_email_if_public: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      promoter_earnings_today: {
        Args: { _promoter_id: string }
        Returns: number
      }
      recalc_campaign_payout: {
        Args: { _promoter_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      brand_tier: "established" | "emerging"
      category_type:
        | "streetwear"
        | "sneakers"
        | "accessories"
        | "luxury"
        | "vintage"
        | "sportswear"
        | "contemporary"
        | "techwear"
        | "outdoor"
        | "heritage"
        | "designer"
        | "skate"
        | "underground"
        | "gothic"
        | "records"
      drop_status: "upcoming" | "live" | "ended"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      brand_tier: ["established", "emerging"],
      category_type: [
        "streetwear",
        "sneakers",
        "accessories",
        "luxury",
        "vintage",
        "sportswear",
        "contemporary",
        "techwear",
        "outdoor",
        "heritage",
        "designer",
        "skate",
        "underground",
        "gothic",
        "records",
      ],
      drop_status: ["upcoming", "live", "ended"],
    },
  },
} as const
