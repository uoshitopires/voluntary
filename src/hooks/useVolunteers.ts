import { useState, useCallback } from 'react';
import { volunteerService } from '../services/volunteer.service';
import type { Voluntario } from '../types';

export const useVolunteers = (igrejaId: string | null) => {
    const [voluntarios, setVoluntarios] = useState<Voluntario[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchVolunteers = useCallback(async () => {
        if (!igrejaId) return;
        setLoading(true);
        try {
            const data = await volunteerService.fetchVolunteers(igrejaId);
            setVoluntarios(data);
        } catch (error) {
            console.error('Erro ao buscar voluntários:', error);
        } finally {
            setLoading(false);
        }
    }, [igrejaId]);

    const saveVolunteer = async (volunteer: Partial<Voluntario>, id?: string) => {
        setLoading(true);
        try {
            if (id && id !== 'novo') {
                await volunteerService.updateVolunteer(id, volunteer);
                setVoluntarios(prev => prev.map(v => v.id === id ? { ...v, ...volunteer } : v));
                return { success: true, message: 'Dados atualizados!' };
            } else {
                const newData = await volunteerService.insertVolunteer(volunteer as Omit<Voluntario, 'id'>);
                setVoluntarios(prev => [...prev, newData]);
                return { success: true, message: 'Voluntário cadastrado!' };
            }
        } catch (error) {
            console.error(error);
            return { success: false, message: 'Erro ao salvar voluntário' };
        } finally {
            setLoading(false);
        }
    };

    const removeVolunteer = async (id: string) => {
        setLoading(true);
        try {
            await volunteerService.deleteVolunteer(id);
            setVoluntarios(prev => prev.filter(v => v.id !== id));
            return { success: true };
        } catch (error) {
            console.error(error);
            return { success: false };
        } finally {
            setLoading(false);
        }
    };

    return {
        voluntarios,
        setVoluntarios,
        loading,
        fetchVolunteers,
        saveVolunteer,
        removeVolunteer
    };
};
