import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://yoshmwrlfsczrthochfw.supabase.co', 'sb_publishable_tGSgU1EG1XUqXTj-2_0k-A_2HcBBWI-');

async function test() {
    const loginInput = "(27) 99812-5789";
    const inputLimpo = loginInput.replace(/\D/g, '');
    const { data, error } = await supabase.from('voluntarios').select('*').or(`whatsapp.eq."${loginInput}",whatsapp.eq."${inputLimpo}",telefone.eq."${inputLimpo}"`).maybeSingle();
    console.log("DATA:", data);
    console.log("ERROR:", error);
}

test();
