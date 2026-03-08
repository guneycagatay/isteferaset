import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

// Mock client or real client based on URL presence
const isReady = supabaseUrl.startsWith('http');

// Public client for client-side or public data
export const supabase = isReady
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null as any;

// Admin client for server actions (bypass RLS)
export const supabaseAdmin = isReady
    ? createClient(supabaseUrl, supabaseServiceKey || supabaseAnonKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    })
    : null as any;
