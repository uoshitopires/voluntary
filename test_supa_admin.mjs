import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://yoshmwrlfsczrthochfw.supabase.co', 'sb_publishable_tGSgU1EG1XUqXTj-2_0k-A_2HcBBWI-');

async function test() {
    const loginInput = "(27) 99812-5789";
    const inputLimpo = loginInput.replace(/\D/g, '');
    const senhaLogin = "ibnj123";
    const { data: configIgreja, error } = await supabase
        .from('configuracoes')
        .select('*')
        .eq('whatsapp_admin', inputLimpo)
        .eq('senha_master', senhaLogin)
        .limit(1)
        .maybeSingle();
    console.log("DATA ADMIN:", configIgreja?.whatsapp_admin);
    console.log("ERROR ADMIN:", error);
}

test();
