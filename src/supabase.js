import { createClient } from '@supabase/supabase-js'

export const SUPABASE_URL = 'https://djjrggxgcjzmmoctptur.supabase.co'
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRqanJnZ3hnY2p6bW1vY3RwdHVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyOTQwNzYsImV4cCI6MjA5NDg3MDA3Nn0.zRIxnEHHEAoRBbtFUbk--l6O2oUO1e-lzzvSc95CYJk'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)