import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim();
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

const noopQuery = {
  select: () => noopQuery,
  insert: async () => ({ data: null, error: null }),
  update: () => noopQuery,
  delete: () => noopQuery,
  eq: async () => ({ data: null, error: null }),
  order: async () => ({ data: null, error: null }),
};

const fallbackClient = {
  from: () => noopQuery,
} as unknown as SupabaseClient<Database>;

export const supabase: SupabaseClient<Database> = isSupabaseConfigured
  ? createClient<Database>(SUPABASE_URL as string, SUPABASE_PUBLISHABLE_KEY as string, {
      auth: {
        storage: localStorage,
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : fallbackClient;
