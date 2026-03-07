import { useState, useCallback, useEffect } from 'react';
import { churchService } from '../services/church.service';
import type { IgrejaConfig } from '../types';

export const useChurchData = (igrejaId: string | null) => {
    const [nomeIgreja, setNomeIgreja] = useState('');
    const [categorias, setCategorias] = useState<string[]>([]);
    const [funcoesPorMinisterio, setFuncoesPorMinisterio] = useState<Record<string, string[]>>({});
    const [senhasMinisterios, setSenhasMinisterios] = useState<Record<string, string>>({});
    const [lideresPorMinisterio, setLideresPorMinisterio] = useState<Record<string, any>>({});
    const [senhaMaster, setSenhaMaster] = useState('');
    const [igrejaLogo, setIgrejaLogo] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchConfig = useCallback(async () => {
        if (!igrejaId) return;
        setLoading(true);
        try {
            const data = await churchService.fetchConfig(igrejaId);
            if (data) {
                setNomeIgreja(data.nome_igreja || '');
                setCategorias(data.ministerios || []);
                setFuncoesPorMinisterio(data.funcoes_ministerios || {});
                setSenhasMinisterios(data.senhas_ministerios || {});
                setLideresPorMinisterio(data.lideres_ministerios || {});
                setSenhaMaster(data.senha_master || '');
                setIgrejaLogo(data.logo_url || null);
            }
        } catch (error) {
            console.error('Erro ao buscar configurações:', error);
        } finally {
            setLoading(false);
        }
    }, [igrejaId]);

    useEffect(() => {
        fetchConfig();
    }, [fetchConfig]);

    const saveConfig = async (updates: Partial<IgrejaConfig>) => {
        if (!igrejaId) return { success: false, message: 'ID da Igreja não encontrado' };
        setLoading(true);
        try {
            await churchService.saveConfig({ ...updates, igreja_id: igrejaId });
            // Recarrega do banco para confirmar a persistência
            await fetchConfig();
            return { success: true, message: 'Configurações salvas! ✅' };
        } catch (error: any) {
            console.error('ERRO ao salvar config:', error);
            return { success: false, message: error?.message || 'Erro ao salvar configurações' };
        } finally {
            setLoading(false);
        }
    };

    return {
        nomeIgreja, setNomeIgreja,
        categorias, setCategorias,
        funcoesPorMinisterio, setFuncoesPorMinisterio,
        senhasMinisterios, setSenhasMinisterios,
        lideresPorMinisterio, setLideresPorMinisterio,
        senhaMaster, setSenhaMaster,
        igrejaLogo, setIgrejaLogo,
        loading,
        fetchConfig,
        saveConfig
    };
};
