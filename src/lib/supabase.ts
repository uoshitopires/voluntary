import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yoshmwrlfsczrthochfw.supabase.co';
const supabaseKey = 'sb_publishable_tGSgU1EG1XUqXTj-2_0k-A_2HcBBWI-'; // Idealmente, isso deveria estar em um arquivo .env

export const supabase = createClient(supabaseUrl, supabaseKey);
