import { supabase } from '../lib/supabase';
import type { IgrejaConfig } from '../types';

export const churchService = {
    async fetchConfig(igrejaId: string) {
        const { data, error } = await supabase
            .from('configuracoes')
            .select('*')
            .eq('igreja_id', igrejaId)
            .maybeSingle();

        if (error) throw error;
        return data as IgrejaConfig | null;
    },

    async saveConfig(config: Partial<IgrejaConfig>) {
        if (!config.igreja_id) throw new Error('Igreja ID is required');

        console.log('[churchService.saveConfig] Iniciando save para igreja_id:', config.igreja_id);
        console.log('[churchService.saveConfig] Dados:', JSON.stringify(config, null, 2));

        const payload = {
            ...config,
            atualizado_em: new Date().toISOString()
        };

        const { data, error } = await supabase
            .from('configuracoes')
            .upsert(payload, { onConflict: 'igreja_id' })
            .select();

        if (error) {
            console.error('[churchService.saveConfig] ERRO Supabase:', error);
            console.error('[churchService.saveConfig] Código:', error.code);
            console.error('[churchService.saveConfig] Detalhes:', error.details);
            console.error('[churchService.saveConfig] Dica:', error.hint);
            throw new Error(`Supabase Error: ${error.message} (code: ${error.code})`);
        }

        console.log('[churchService.saveConfig] Salvo com sucesso:', data);
    },

    async uploadLogo(igrejaId: string, file: File) {
        const fileName = `logo-${igrejaId}-${Date.now()}.jpg`;
        const { data, error: uploadError } = await supabase.storage
            .from('logos')
            .upload(`${igrejaId}/${fileName}`, file, { upsert: true });

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
            .from('logos')
            .getPublicUrl(`${igrejaId}/${fileName}`);

        await this.saveConfig({ igreja_id: igrejaId, logo_url: publicUrl });
        return publicUrl;
    }
};
