// External Supabase client - Now the default database for the application
import { createClient } from '@supabase/supabase-js';

const EXTERNAL_SUPABASE_URL = 'https://tlxbfaamdkjngtndongh.supabase.co';
const EXTERNAL_SUPABASE_KEY = import.meta.env.VITE_EXTERNAL_SUPABASE_KEY;

if (!EXTERNAL_SUPABASE_KEY) {
  console.error('VITE_EXTERNAL_SUPABASE_KEY is not set');
}

// Main Supabase client - using external database
export const supabase = createClient(EXTERNAL_SUPABASE_URL, EXTERNAL_SUPABASE_KEY || '', {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});
