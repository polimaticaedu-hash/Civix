
/**
 * Fix: Removed problematic triple-slash reference to 'vite/client' which was causing build errors.
 * ImportMetaEnv and ImportMeta are manually declared below for compatibility and type safety.
 */

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_GEMINI_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}