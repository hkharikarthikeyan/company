import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL  = 'https://isblaimsaznummjoudnq.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlzYmxhaW1zYXpudW1tam91ZG5xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU5MjQ2NzUsImV4cCI6MjEwMTUwMDY3NX0.uFAvs0pft4SvxTyt7PtGmFoHJYAkoDA6fLi4cRkdwpo';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);
