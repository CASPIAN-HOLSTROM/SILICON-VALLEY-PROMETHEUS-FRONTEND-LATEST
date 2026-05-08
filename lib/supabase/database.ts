export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type WorkspaceRole = 'owner' | 'admin' | 'editor' | 'viewer'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          full_name: string | null
          avatar_url: string | null
          default_workspace_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email?: string | null
          full_name?: string | null
          avatar_url?: string | null
          default_workspace_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          email?: string | null
          full_name?: string | null
          avatar_url?: string | null
          default_workspace_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      workspaces: {
        Row: {
          id: string
          name: string
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      workspace_members: {
        Row: {
          id: string
          workspace_id: string
          user_id: string
          role: WorkspaceRole
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          user_id: string
          role: WorkspaceRole
          created_at?: string
          updated_at?: string
        }
        Update: {
          workspace_id?: string
          user_id?: string
          role?: WorkspaceRole
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          workspace_id: string
          created_by: string | null
          title: string
          status: string
          thumbnail_url: string | null
          preview_kind: string | null
          source_asset_id: string | null
          source_profile: Json | null
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          created_by?: string | null
          title: string
          status?: string
          thumbnail_url?: string | null
          preview_kind?: string | null
          source_asset_id?: string | null
          source_profile?: Json | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          workspace_id?: string
          created_by?: string | null
          title?: string
          status?: string
          thumbnail_url?: string | null
          preview_kind?: string | null
          source_asset_id?: string | null
          source_profile?: Json | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      assets: {
        Row: {
          id: string
          workspace_id: string
          project_id: string | null
          created_by: string | null
          kind: string
          name: string
          mime_type: string | null
          size_bytes: number | null
          storage_provider: string
          storage_key: string | null
          public_url: string | null
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          project_id?: string | null
          created_by?: string | null
          kind: string
          name: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_provider?: string
          storage_key?: string | null
          public_url?: string | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          workspace_id?: string
          project_id?: string | null
          created_by?: string | null
          kind?: string
          name?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_provider?: string
          storage_key?: string | null
          public_url?: string | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      renders: {
        Row: {
          id: string
          workspace_id: string
          project_id: string | null
          created_by: string | null
          status: string
          output_kind: string | null
          storage_provider: string
          storage_key: string | null
          public_url: string | null
          mime_type: string | null
          file_size_bytes: number | null
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          project_id?: string | null
          created_by?: string | null
          status?: string
          output_kind?: string | null
          storage_provider?: string
          storage_key?: string | null
          public_url?: string | null
          mime_type?: string | null
          file_size_bytes?: number | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          workspace_id?: string
          project_id?: string | null
          created_by?: string | null
          status?: string
          output_kind?: string | null
          storage_provider?: string
          storage_key?: string | null
          public_url?: string | null
          mime_type?: string | null
          file_size_bytes?: number | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      social_accounts: {
        Row: {
          id: string
          workspace_id: string
          created_by: string | null
          provider: string
          provider_account_id: string
          handle: string | null
          display_name: string | null
          avatar_url: string | null
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          created_by?: string | null
          provider: string
          provider_account_id: string
          handle?: string | null
          display_name?: string | null
          avatar_url?: string | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          workspace_id?: string
          created_by?: string | null
          provider?: string
          provider_account_id?: string
          handle?: string | null
          display_name?: string | null
          avatar_url?: string | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          workspace_id: string
          created_by: string | null
          provider: string
          plan_id: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          current_period_end: string | null
          cancel_at_period_end: boolean
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          created_by?: string | null
          provider?: string
          plan_id?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          workspace_id?: string
          created_by?: string | null
          provider?: string
          plan_id?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      usage_events: {
        Row: {
          id: string
          workspace_id: string
          created_by: string | null
          event_type: string
          quantity: number
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          created_by?: string | null
          event_type: string
          quantity?: number
          metadata?: Json
          created_at?: string
        }
        Update: {
          workspace_id?: string
          created_by?: string | null
          event_type?: string
          quantity?: number
          metadata?: Json
          created_at?: string
        }
      }
    }
    Enums: {
      workspace_role: WorkspaceRole
    }
  }
}
