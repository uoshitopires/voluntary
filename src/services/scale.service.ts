import { supabase } from '../lib/supabase';
import type { Escala } from '../types';

export const scaleService = {
    async fetchScale(igrejaId: string, data: string, ministerio: string) {
        const { data: res, error } = await supabase
            .from('escalas_postadas')
            .select('*')
            .eq('igreja_id', igrejaId)
            .eq('data', data)
            .eq('ministerio', ministerio)
            .maybeSingle();

        if (error) throw error;
        // Fallback para data_escala se data vier vazio em algumas versões da tabela
        if (!res) {
            const { data: resAlt, error: errAlt } = await supabase
                .from('escalas_postadas')
                .select('*')
                .eq('igreja_id', igrejaId)
                .eq('data_escala', data)
                .eq('ministerio', ministerio)
                .maybeSingle();
            if (errAlt) throw errAlt;
            return resAlt as Escala | null;
        }
        return res as Escala | null;
    },

    async saveScale(scale: Partial<Escala>) {
        const { error } = await supabase
            .from('escalas_postadas')
            .upsert(scale, { onConflict: 'igreja_id, data, ministerio' });

        if (error) {
            // Tenta com a constraint alternativa se falhar
            const { error: errorAlt } = await supabase
                .from('escalas_postadas')
                .upsert(scale, { onConflict: 'igreja_id, data_escala, ministerio' });
            if (errorAlt) throw errorAlt;
        }
    },

    async fetchAllScales(igrejaId: string) {
        const { data, error } = await supabase
            .from('escalas_postadas')
            .select('*')
            .eq('igreja_id', igrejaId);

        if (error) throw error;
        return data as Escala[];
    },

    async fetchAvisos(igrejaId: string) {
        const { data, error } = await supabase
            .from('avisos_ministerios')
            .select('*'); // Idealmente filtrar por igreja_id se existir a coluna

        if (error) throw error;
        return data;
    },

    async saveAviso(aviso: { texto: string, ministerio: string, igreja_id?: string }) {
        // Deleta o anterior se houver
        await supabase.from('avisos_ministerios').delete().eq('ministerio', aviso.ministerio);

        const { error } = await supabase
            .from('avisos_ministerios')
            .insert([aviso]);

        if (error) throw error;
    }
};
