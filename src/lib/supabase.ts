import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://jxzrojtcgdwmrpralebp.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4enJvanRjZ2R3bXJwcmFsZWJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NTMwMTAsImV4cCI6MjExNDAyOTAxMH0.Sby8a1fX5mV84WMx13uIjDrlIUpk82qo7wVjVm97jck';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
