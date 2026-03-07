import { supabase } from '../lib/supabase';
import type { Voluntario } from '../types';

export const volunteerService = {
    async fetchVolunteers(igrejaId: string) {
        const { data, error } = await supabase
            .from('voluntarios')
            .select('*')
            .eq('igreja_id', igrejaId);

        if (error) throw error;
        return data as Voluntario[];
    },

    async updateVolunteer(id: string, updates: Partial<Voluntario>) {
        const { error } = await supabase
            .from('voluntarios')
            .update(updates)
            .eq('id', id);

        if (error) throw error;
    },

    async insertVolunteer(volunteer: Omit<Voluntario, 'id'>) {
        const { data, error } = await supabase
            .from('voluntarios')
            .insert([volunteer])
            .select()
            .single();

        if (error) throw error;
        return data as Voluntario;
    },

    async deleteVolunteer(id: string) {
        const { error } = await supabase
            .from('voluntarios')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    async setIndisponibilidade(id: string, dates: string[]) {
        const { error } = await supabase
            .from('voluntarios')
            .update({ indisponibilidade: dates })
            .eq('id', id);

        if (error) throw error;
    }
};
