import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/* ============================================================
   Browser client — used in Client Components
   Uses the anon key (public, respects RLS)
   ============================================================ */
export function createBrowserClient() {
  return createClient(supabaseUrl, supabaseAnonKey);
}

/* ============================================================
   Server client — used in Server Components & Route Handlers
   Uses the service role key to bypass RLS for admin reads
   Falls back to anon key if service role key is not set
   ============================================================ */
export function createServerClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return createClient(
    supabaseUrl,
    serviceRoleKey || supabaseAnonKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

/* Singleton browser client for reuse */
let browserClient: ReturnType<typeof createBrowserClient> | null = null;

export function getSupabaseBrowserClient() {
  if (!browserClient) {
    browserClient = createBrowserClient();
  }
  return browserClient!;
}
