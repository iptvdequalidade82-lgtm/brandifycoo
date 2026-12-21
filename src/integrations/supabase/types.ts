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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          created_at: string
          created_by: string
          details: Json | null
          entity_id: string
          entity_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          created_by: string
          details?: Json | null
          entity_id: string
          entity_type: string
          id?: string
        }
        Update: {
          action?: string
          created_at?: string
          created_by?: string
          details?: Json | null
          entity_id?: string
          entity_type?: string
          id?: string
        }
        Relationships: []
      }
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          model: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          model?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          model?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          image_urls: Json | null
          model_used: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          conversation_id: string
          created_at?: string
          id?: string
          image_urls?: Json | null
          model_used?: string | null
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          image_urls?: Json | null
          model_used?: string | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount_cents: number
          category: string
          created_at: string
          created_by: string
          description: string
          expense_date: string
          id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          category?: string
          created_at?: string
          created_by: string
          description: string
          expense_date?: string
          id?: string
        }
        Update: {
          amount_cents?: number
          category?: string
          created_at?: string
          created_by?: string
          description?: string
          expense_date?: string
          id?: string
        }
        Relationships: []
      }
      extra_revenue: {
        Row: {
          amount_cents: number
          created_at: string
          created_by: string
          description: string
          id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          created_by: string
          description: string
          id?: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          created_by?: string
          description?: string
          id?: string
        }
        Relationships: []
      }
      instagram_plans: {
        Row: {
          created_at: string
          custom_niches: NonNullable<Json>
          id: string
          month_key: string
          month_plan: NonNullable<Json>
          updated_at: string
          week_niches: NonNullable<Json>
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_niches?: NonNullable<Json>
          id?: string
          month_key: string
          month_plan?: NonNullable<Json>
          updated_at?: string
          week_niches?: NonNullable<Json>
          year?: number
        }
        Update: {
          created_at?: string
          custom_niches?: NonNullable<Json>
          id?: string
          month_key?: string
          month_plan?: NonNullable<Json>
          updated_at?: string
          week_niches?: NonNullable<Json>
          year?: number
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          source?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          source?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_checklist: {
        Row: {
          checked: boolean
          checked_at: string | null
          created_at: string
          id: string
          label: string
          project_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          checked?: boolean
          checked_at?: string | null
          created_at?: string
          id?: string
          label: string
          project_id: string
          sort_order?: number
        }
        Update: {
          checked?: boolean
          checked_at?: string | null
          created_at?: string
          id?: string
          label?: string
          project_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_checklist_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          amount_received_cents: number | null
          client_email: string | null
          client_name: string
          client_phone: string | null
          created_at: string
          created_by: string
          due_date: string | null
          id: string
          notes: string | null
          payment_status: string | null
          plan: Database["public"]["Enums"]["project_plan"]
          start_date: string | null
          status: Database["public"]["Enums"]["project_status"]
          title: string
          total_amount_cents: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_received_cents?: number | null
          client_email?: string | null
          client_name: string
          client_phone?: string | null
          created_at?: string
          created_by: string
          due_date?: string | null
          id?: string
          notes?: string | null
          payment_status?: string | null
          plan?: Database["public"]["Enums"]["project_plan"]
          start_date?: string | null
          status?: Database["public"]["Enums"]["project_status"]
          title: string
          total_amount_cents?: number | null
          updated_at?: string
        }
        Update: {
          amount_received_cents?: number | null
          client_email?: string | null
          client_name?: string
          client_phone?: string | null
          created_at?: string
          created_by?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          payment_status?: string | null
          plan?: Database["public"]["Enums"]["project_plan"]
          start_date?: string | null
          status?: Database["public"]["Enums"]["project_status"]
          title?: string
          total_amount_cents?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      proposals: {
        Row: {
          amount_cents: number
          cakto_checkout_url: string | null
          cakto_offer_id: string | null
          client_email: string | null
          client_name: string
          client_phone: string | null
          created_at: string
          created_by: string
          description: string | null
          final_cakto_checkout_url: string | null
          final_cakto_offer_id: string | null
          final_method: string
          id: string
          init_amount_cents: number | null
          init_method: string
          installments: number
          status: string
          stripe_checkout_url: string | null
          stripe_session_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          cakto_checkout_url?: string | null
          cakto_offer_id?: string | null
          client_email?: string | null
          client_name: string
          client_phone?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          final_cakto_checkout_url?: string | null
          final_cakto_offer_id?: string | null
          final_method?: string
          id?: string
          init_amount_cents?: number | null
          init_method?: string
          installments?: number
          status?: string
          stripe_checkout_url?: string | null
          stripe_session_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          cakto_checkout_url?: string | null
          cakto_offer_id?: string | null
          client_email?: string | null
          client_name?: string
          client_phone?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          final_cakto_checkout_url?: string | null
          final_cakto_offer_id?: string | null
          final_method?: string
          id?: string
          init_amount_cents?: number | null
          init_method?: string
          installments?: number
          status?: string
          stripe_checkout_url?: string | null
          stripe_session_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_blocks: {
        Row: {
          block_type: string
          content: NonNullable<Json>
          created_at: string
          id: string
          site_id: string
          sort_order: number
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          block_type: string
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          site_id: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Update: {
          block_type?: string
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          site_id?: string
          sort_order?: number
          updated_at?: string
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "site_blocks_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "user_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      site_previews: {
        Row: {
          client_email: string | null
          client_name: string
          client_phone: string | null
          color_palette: string | null
          created_at: string
          feedback: string | null
          feedback_at: string | null
          html_storage_path: string | null
          id: string
          plan: string
          segment: string | null
          slogan: string | null
        }
        ComputedFields: never
        Insert: {
          client_email?: string | null
          client_name: string
          client_phone?: string | null
          color_palette?: string | null
          created_at?: string
          feedback?: string | null
          feedback_at?: string | null
          html_storage_path?: string | null
          id?: string
          plan?: string
          segment?: string | null
          slogan?: string | null
        }
        Update: {
          client_email?: string | null
          client_name?: string
          client_phone?: string | null
          color_palette?: string | null
          created_at?: string
          feedback?: string | null
          feedback_at?: string | null
          html_storage_path?: string | null
          id?: string
          plan?: string
          segment?: string | null
          slogan?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          amount_cents: number
          cakto_checkout_url: string | null
          cakto_offer_id: string | null
          created_at: string
          expires_at: string | null
          id: string
          paid_at: string | null
          payment_method: string | null
          plan: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          cakto_checkout_url?: string | null
          cakto_offer_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          paid_at?: string | null
          payment_method?: string | null
          plan?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_cents?: number
          cakto_checkout_url?: string | null
          cakto_offer_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          paid_at?: string | null
          payment_method?: string | null
          plan?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          admin_response: string | null
          created_at: string
          id: string
          message: string
          responded_at: string | null
          status: string
          subject: string
          updated_at: string
          user_email: string | null
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          created_at?: string
          id?: string
          message: string
          responded_at?: string | null
          status?: string
          subject: string
          updated_at?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          admin_response?: string | null
          created_at?: string
          id?: string
          message?: string
          responded_at?: string | null
          status?: string
          subject?: string
          updated_at?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_sites: {
        Row: {
          admin_notes: string | null
          created_at: string
          id: string
          name: string
          slug: string | null
          status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          name?: string
          slug?: string | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          name?: string
          slug?: string | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      submit_preview_feedback: {
        Args: { _feedback: string; _preview_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user"
      project_plan: "essencial" | "profissional" | "premium"
      project_status:
        | "briefing"
        | "design"
        | "desenvolvimento"
        | "revisao"
        | "entregue"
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
      app_role: ["admin", "user"],
      project_plan: ["essencial", "profissional", "premium"],
      project_status: [
        "briefing",
        "design",
        "desenvolvimento",
        "revisao",
        "entregue",
      ],
    },
  },
} as const
