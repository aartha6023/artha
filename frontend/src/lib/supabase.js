import { createClient } from '@supabase/supabase-js'

// Grab our hidden keys from the environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Initialize and export the single connection client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)