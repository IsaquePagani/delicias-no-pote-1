import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

/**
 * A chave publica. O Supabase passou a emitir `sb_publishable_...`, mas o nome
 * antigo `NEXT_PUBLIC_SUPABASE_ANON_KEY` continua aceito.
 */
function publicKey(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

/**
 * `sb_secret_...` equivale ao service_role e contorna RLS. Jamais deve chegar ao
 * bundle do navegador, entao tratamos a configuracao como invalida.
 */
function isSecretKey(key: string | undefined): boolean {
  return Boolean(key && key.trim().startsWith("sb_secret_"));
}

export function supabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) && !isSecretKey(publicKey());
}

function baseConfig(): { url: string; anonKey: string } {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    anonKey: publicKey() as string,
  };
}

/** Cliente de leitura usado nos Server Components. */
export function createServerClient(): SupabaseClient | null {
  if (!supabaseConfigured()) return null;
  const { url, anonKey } = baseConfig();
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Cliente único para o navegador (login do admin + CRUD). */
export function getBrowserClient(): SupabaseClient | null {
  if (typeof window === "undefined") return null;
  if (!browserClient && supabaseConfigured()) {
    const { url, anonKey } = baseConfig();
    browserClient = createClient(url, anonKey);
  }
  return browserClient;
}
