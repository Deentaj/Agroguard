import { createClient } from '@supabase/supabase-js'

// Using your actual credentials directly
const supabaseUrl = 'https://jesmzklvtkjhwzqjisiw.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Implc216a2x2dGtqaHd6cWppc2l3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcyODg0MTIsImV4cCI6MjA4Mjg2NDQxMn0.3EMhGXzFcaYv8zYtd-YR6FD0pxJGHm-ACEmK0sZkZm4'

console.log('Supabase URL:', supabaseUrl)
console.log('Supabase Key exists:', !!supabaseAnonKey)

export const supabase = createClient(supabaseUrl, supabaseAnonKey)