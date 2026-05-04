import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gmpikoglifmxjiyajjnd.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdtcGlrb2dsaWZteGppeWFqam5kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4NDcwOTAsImV4cCI6MjA5MzQyMzA5MH0.K7AtoOM4KrAJv-OAu7Q5dF8jWErBbGVoatjqa1dY51s';

export const supabase = createClient(supabaseUrl, supabaseKey);