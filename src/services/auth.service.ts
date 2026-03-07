import { supabase } from '../lib/supabase';
import type { Voluntario } from '../types';

export const authService = {
    async login(loginInput: string, senhaLogin: string) {
        const inputLimpo = loginInput.replace(/\D/g, '');
        const ehEmail = loginInput.includes('@');

        let query = supabase.from('voluntarios').select('*');

        if (ehEmail) {
            query = query.eq('email', loginInput.toLowerCase().trim());
        } else {
            query = query.or(`whatsapp.eq."${loginInput}",whatsapp.eq."${inputLimpo}",telefone.eq."${inputLimpo}"`);
        }

        const { data, error } = await query.eq('senha', senhaLogin).limit(1).maybeSingle();

        if (error) throw error;
        return data as Voluntario | null;
    },

    async loginAdmin(telefoneLimpo: string, senhaLogin: string) {
        const { data: configIgreja, error } = await supabase
            .from('configuracoes')
            .select('*')
            .eq('whatsapp_admin', telefoneLimpo)
            .eq('senha_master', senhaLogin)
            .limit(1)
            .maybeSingle();

        if (error) throw error;
        return configIgreja;
    },

    async getSession() {
        const session = localStorage.getItem('user_session');
        if (!session) return null;
        try {
            return JSON.parse(session);
        } catch {
            return null;
        }
    },

    saveSession(data: any, nivel: string, igrejaId: string) {
        localStorage.setItem('user_session', JSON.stringify(data));
        localStorage.setItem('user_id', data.id || data.igreja_id);
        localStorage.setItem('user_nivel', nivel);
        localStorage.setItem('igreja_id', igrejaId);
        localStorage.setItem('user_nome', data.nome || data.nome_admin_principal);
        localStorage.setItem('user_telefone', data.telefone || data.whatsapp || data.whatsapp_admin);
        localStorage.setItem('user_ministerio', data.ministerio || (nivel === 'admin' ? 'ADMINISTRAÇÃO' : ''));
    },

    clearSession() {
        localStorage.clear();
    },

    async uploadFoto(userId: string, file: File, tabela: 'voluntarios' | 'configuracoes') {
        const fileExt = file.name.split('.').pop();
        const fileName = `${userId}-${Math.random()}.${fileExt}`;
        const filePath = `avatars/${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('voluntary')
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
            .from('voluntary')
            .getPublicUrl(filePath);

        const idField = tabela === 'voluntarios' ? 'id' : 'igreja_id';
        const photoField = tabela === 'voluntarios' ? 'foto' : 'logo_url';

        const { error: updateError } = await supabase
            .from(tabela)
            .update({ [photoField]: publicUrl })
            .eq(idField, userId);

        if (updateError) throw updateError;

        return publicUrl;
    }
};
