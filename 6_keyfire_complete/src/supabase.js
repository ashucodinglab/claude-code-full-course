import { createClient } from '@supabase/supabase-js'

let client

/** Made on first use, so that a missing .env.local does not stop the shop page. */
export function getSupabase() {
  client ??= createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)
  return client
}
