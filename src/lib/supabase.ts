import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

/**
 * Server-only Supabase client using the service role key (shared with the
 * Fovestta project). Bypasses Row Level Security, so it must never be
 * imported from client components. Returns null when env vars are missing.
 */
export function createServerSupabase(): SupabaseClient | null {
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) return null;

  client = createClient(url, serviceRoleKey, { auth: { persistSession: false } });
  return client;
}
