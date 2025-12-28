
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

// Placeholder values - these must be replaced with valid Supabase credentials for production
const supabaseUrl = 'https://your-project-url.supabase.co';
const supabaseAnonKey = 'your-anon-key';

// Helper to check if Supabase is actually configured
export const isSupabaseConfigured = 
  supabaseUrl !== 'https://your-project-url.supabase.co' && 
  supabaseAnonKey !== 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
