import { useState, useCallback, useEffect, useMemo } from 'react';
import { scaleService } from '../services/scale.service';
import type { Escala, Voluntario, Aviso } from '../types';

export const useScaleManagement = (igrejaId: string | null, ministerioAtivo: string) => {
    const [dataEscala, setDataEscala] = useState(() => new Date().toISOString().split('T')[0]);
    const [selecionados, setSelecionados] = useState<string[]>([]);
    const [confirmados, setConfirmados] = useState<string[]>([]);
    const [pedidosTroca, setPedidosTroca] = useState<string[]>([]);
    const [escalaTipo, setEscalaTipo] = useState<'regular' | 'especial'>('regular');
    const [nomeEvento, setNomeEvento] = useState('');
    const [avisos, setAvisos] = useState<Aviso[]>([]);
    const [datasComEscala, setDatasComEscala] = useState<{ data: string, tipo: string }[]>([]);
    const [loading, setLoading] = useState(false);
    const [temAlteracoesPendentes, setTemAlteracoesPendentes] = useState(false);

    const fetchScale = useCallback(async () => {
        if (!igrejaId || !dataEscala || !ministerioAtivo) return;
        setLoading(true);
        try {
            const data = await scaleService.fetchScale(igrejaId, dataEscala, ministerioAtivo);
            if (data) {
                setSelecionados(data.selecionados_ids || data.detalhes?.selecionados || []);
                setConfirmados(data.confirmados_ids || data.detalhes?.confirmados || []);
                setPedidosTroca(data.pedidos_troca_ids || data.detalhes?.pedidosTroca || []);
                setEscalaTipo(data.tipo || 'regular');
                setNomeEvento(data.nome_evento || data.evento || '');
                setTemAlteracoesPendentes(false);
            } else {
                setSelecionados([]);
                setConfirmados([]);
                setPedidosTroca([]);
                setEscalaTipo('regular');
                setNomeEvento('');
                setTemAlteracoesPendentes(false);
            }
        } catch (error) {
            console.error('Erro ao buscar escala:', error);
        } finally {
            setLoading(false);
        }
    }, [igrejaId, dataEscala, ministerioAtivo]);

    const fetchAvisos = useCallback(async () => {
        if (!igrejaId) return;
        try {
            const data = await scaleService.fetchAvisos(igrejaId);
            setAvisos(data || []);
        } catch (error) {
            console.error('Erro ao buscar avisos:', error);
        }
    }, [igrejaId]);

    const fetchDatasComEscala = useCallback(async () => {
        if (!igrejaId) return;
        try {
            const scales = await scaleService.fetchAllScales(igrejaId);
            const uniqueDatas = Array.from(new Set(scales.map(s => s.data || s.data_escala))).filter(Boolean);
            const formatted = (uniqueDatas as string[]).map(d => ({
                data: d,
                tipo: scales.find(s => (s.data === d || s.data_escala === d))?.tipo || 'regular'
            }));
            setDatasComEscala(formatted);
        } catch (error) {
            console.error('Erro ao buscar datas:', error);
        }
    }, [igrejaId]);

    useEffect(() => {
        fetchScale();
        fetchAvisos();
        fetchDatasComEscala();
    }, [fetchScale, fetchAvisos, fetchDatasComEscala]);

    const saveScale = async () => {
        if (!igrejaId || !dataEscala || !ministerioAtivo) return { success: false, message: 'Dados insuficientes' };
        setLoading(true);
        try {
            const scaleData: Partial<Escala> = {
                igreja_id: igrejaId,
                data: dataEscala,
                ministerio: ministerioAtivo,
                tipo: escalaTipo,
                evento: nomeEvento,
                nome_evento: nomeEvento,
                selecionados_ids: selecionados,
                confirmados_ids: confirmados,
                pedidos_troca_ids: pedidosTroca,
                detalhes: { selecionados, confirmados, pedidosTroca }
            };
            await scaleService.saveScale(scaleData);
            setTemAlteracoesPendentes(false);
            return { success: true, message: 'Escala salva com sucesso!' };
        } catch (error) {
            console.error(error);
            return { success: false, message: 'Erro ao salvar escala' };
        } finally {
            setLoading(false);
        }
    };

    const saveAviso = async (aviso: { texto: string, ministerio: string, igreja_id: string }) => {
        setLoading(true);
        try {
            await scaleService.saveAviso(aviso);
            setAvisos(prev => {
                const index = prev.findIndex(a => a.ministerio === aviso.ministerio);
                if (index >= 0) {
                    const newAvisos = [...prev];
                    newAvisos[index] = { ...newAvisos[index], texto: aviso.texto };
                    return newAvisos;
                }
                return [...prev, { id: '', ...aviso }];
            });
            return { success: true };
        } catch (error) {
            console.error(error);
            return { success: false };
        } finally {
            setLoading(false);
        }
    };

    const publicarTudo = async (voluntarios: Voluntario[], avisoTexto: string) => {
        setLoading(true);
        try {
            const listaVoluntariosJSON = voluntarios
                .filter(v => selecionados.includes(v.id))
                .map(v => ({ id: v.id, nome: v.nome, telefone: v.telefone, funcao: v.funcao }));

            const scaleData: Partial<Escala> = {
                igreja_id: igrejaId!,
                data: dataEscala,
                data_escala: dataEscala,
                ministerio: ministerioAtivo,
                selecionados_ids: selecionados,
                confirmados_ids: confirmados,
                pedidos_troca_ids: pedidosTroca,
                tipo: escalaTipo,
                nome_evento: nomeEvento,
                // @ts-ignore
                voluntarios: listaVoluntariosJSON
            };

            await scaleService.saveScale(scaleData);
            if (avisoTexto) {
                await saveAviso({ texto: avisoTexto, ministerio: ministerioAtivo, igreja_id: igrejaId! });
            }

            setTemAlteracoesPendentes(false);
            return { success: true, message: 'Escala publicada! ✨' };
        } catch (error) {
            console.error(error);
            return { success: false, message: 'Erro ao publicar escala' };
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmacao = async (vId: string, jaConfirmou: boolean) => {
        try {
            const novosConfirmados = jaConfirmou
                ? confirmados.filter(id => id !== vId)
                : [...confirmados, vId];

            setConfirmados(novosConfirmados);

            const scaleData: Partial<Escala> = {
                igreja_id: igrejaId!,
                data: dataEscala,
                data_escala: dataEscala,
                ministerio: ministerioAtivo,
                selecionados_ids: selecionados,
                confirmados_ids: novosConfirmados,
                pedidos_troca_ids: pedidosTroca,
                tipo: escalaTipo,
                nome_evento: nomeEvento
            };

            await scaleService.saveScale(scaleData);
            return { success: true };
        } catch (error) {
            console.error(error);
            return { success: false };
        }
    };

    return {
        dataEscala, setDataEscala,
        selecionados, setSelecionados,
        confirmados, setConfirmados,
        pedidosTroca, setPedidosTroca,
        escalaTipo, setEscalaTipo,
        nomeEvento, setNomeEvento,
        avisos, setAvisos,
        datasComEscala,
        loading,
        temAlteracoesPendentes, setTemAlteracoesPendentes,
        saveScale,
        saveAviso,
        publicarTudo,
        handleConfirmacao,
        fetchScale
    };
};
