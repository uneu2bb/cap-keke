import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Client-side code receives only the publishable/anon key.
// Privileged service-role access is intentionally isolated in server route handlers.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
