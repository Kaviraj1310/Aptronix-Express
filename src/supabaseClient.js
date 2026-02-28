// supabaseClient.js
// Install: npm install @supabase/supabase-js
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL  = import.meta.env.VITE_SUPABASE_URL   || 'https://anumupjqemiajcweygsq.supabase.co'
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON  || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFudW11cGpxZW1pYWpjd2V5Z3NxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxODk2MDYsImV4cCI6MjA4Nzc2NTYwNn0.Ajf-3mKtRm7DVti6pN87Ltb3Km9LNtlSYN7KFvLSC3k'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON)