import React from 'react';
import { Search, Megaphone, Save, Loader2, Star, Eraser, ListFilter, MousePointerClick, Ticket, Share2, AlertCircle, Check, Calendar } from 'lucide-react';
import { VoluntarioCard } from '../../components/cards/VoluntarioCard';
import type { Voluntario } from '../../types';

interface DashboardProps {
    perfil: 'admin' | 'lider' | 'voluntario' | null;
    ministerioAtivo: string;
    corAtiva: string;
    busca: string;
    setBusca: (v: string) => void;
    dataEscala: string;
    setDataEscala: (v: string) => void;
    avisoInput: string;
    setAvisoInput: (v: string) => void;
    loading: boolean;
    onSalvarAviso: () => void;
    escalaTipo: 'regular' | 'especial';
    setEscalaTipo: (v: 'regular' | 'especial') => void;
    nomeEvento: string;
    setNomeEvento: (v: string) => void;
    funcoesDisponiveis: string[];
    filtroCargoAtivo: string;
    setFiltroCargoAtivo: (v: string) => void;
    onLimparEscala: () => void;
    datasComEscala: any[];
    listaExibida: Voluntario[];
    usuarioLogado: any;
    selecionados: string[];
    confirmados: string[];
    pedidosTroca: string[];
    idsEscaladosEmOutros: string[];
    temAlteracoesPendentes: boolean;
    onPublicarTudo: () => void;
    onCompartilhar: () => void;
    onExchangeLeader: (v: Voluntario) => void;
    onSetSelecionados: (v: any) => void;
    onConfirmacaoVoluntario: (id: string, nome: string) => void;
    onSolicitarTroca: (id: string, nome: string) => void;
    onEdit: (v: Voluntario) => void;
    showToast: (msg: string, tipo?: any) => void;
}

export const Dashboard = ({
    perfil, ministerioAtivo, corAtiva, busca, setBusca, dataEscala, setDataEscala,
    avisoInput, setAvisoInput, loading, onSalvarAviso, escalaTipo, setEscalaTipo,
    nomeEvento, setNomeEvento, funcoesDisponiveis, filtroCargoAtivo, setFiltroCargoAtivo,
    onLimparEscala, datasComEscala, listaExibida,
    selecionados, confirmados, pedidosTroca, idsEscaladosEmOutros, temAlteracoesPendentes,
    onPublicarTudo, onCompartilhar, onExchangeLeader, onSetSelecionados,
    onConfirmacaoVoluntario, onSolicitarTroca, onEdit, showToast
}: DashboardProps) => {
    const isAdminOrLider = perfil === 'admin' || perfil === 'lider';
    const isVoluntario = perfil === 'voluntario';

    return (
        <main className="p-5 max-w-lg mx-auto space-y-6 pb-40">
            <div className="flex gap-2 items-center">
                <div className="flex-1 bg-white px-5 py-4 rounded-2xl border flex items-center gap-3 shadow-sm focus-within:border-blue-400">
                    <Search size={18} className="text-slate-300" />
                    <input className="w-full outline-none font-bold text-base bg-transparent" placeholder="Procurar..." value={busca} onChange={e => setBusca(e.target.value)} />
                </div>
                <div className="relative flex-shrink-0">
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none z-0">
                        <Calendar size={18} style={{ color: corAtiva }} />
                    </div>
                    <input
                        type="date"
                        style={{ color: corAtiva }}
                        className="block bg-transparent border border-slate-200 pl-4 pr-10 py-4 rounded-2xl font-black text-[12px] outline-none shadow-sm focus:border-blue-400 appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer relative z-10"
                        value={dataEscala}
                        onChange={e => setDataEscala(e.target.value)}
                    />
                </div>
            </div>

            {isAdminOrLider && (
                <div className="bg-white p-5 rounded-[32px] border-2 border-blue-50 space-y-3 shadow-sm">
                    <p className="text-[10px] font-black uppercase text-blue-400 tracking-widest flex items-center gap-2">
                        <Megaphone size={14} /> Mural de Avisos do Ministério
                    </p>
                    <div className="relative">
                        <textarea
                            className="w-full bg-slate-50 p-4 rounded-2xl font-bold text-base border border-slate-100 outline-none placeholder:text-slate-300 text-slate-700 min-h-[80px] resize-none"
                            placeholder="Digite um aviso para seus voluntários..."
                            value={avisoInput}
                            onChange={(e) => setAvisoInput(e.target.value)}
                        />
                        <button
                            onClick={onSalvarAviso}
                            disabled={loading}
                            className="absolute bottom-3 right-3 bg-blue-600 text-white p-2 rounded-xl shadow-lg active:scale-90 transition-all disabled:opacity-50"
                        >
                            {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                        </button>
                    </div>
                    <p className="text-[9px] text-slate-400 italic">Este aviso aparecerá na tela inicial para os membros deste setor.</p>
                </div>
            )}

            {isAdminOrLider && (
                <div className="bg-white p-5 rounded-[32px] border-2 border-dashed border-slate-200 space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2"><Star size={14} className="text-orange-500" /> Escala Especial?</p>
                        <div className="flex bg-slate-100 p-1 rounded-xl">
                            <button onClick={() => setEscalaTipo('regular')} className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${escalaTipo === 'regular' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-400'}`}>Não</button>
                            <button onClick={() => setEscalaTipo('especial')} className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${escalaTipo === 'especial' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400'}`}>Sim</button>
                        </div>
                    </div>
                    {escalaTipo === 'especial' && (
                        <input className="w-full bg-orange-50 p-4 rounded-2xl font-bold text-base border border-orange-100 outline-none placeholder:text-orange-300 text-orange-700" placeholder="Nome do Evento" value={nomeEvento} onChange={e => setNomeEvento(e.target.value)} />
                    )}
                </div>
            )}

            {isAdminOrLider && (
                <div className="space-y-3">
                    {funcoesDisponiveis.length > 0 && (
                        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                            <button onClick={() => setFiltroCargoAtivo('')} className={`flex-shrink-0 px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${filtroCargoAtivo === '' ? 'bg-slate-900 text-white' : 'bg-white text-slate-400 border'}`}>Todos</button>
                            {funcoesDisponiveis.map(f => (
                                <button key={f} onClick={() => setFiltroCargoAtivo(f === filtroCargoAtivo ? '' : f)} className={`flex-shrink-0 px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${filtroCargoAtivo === f ? 'text-white' : 'bg-white text-slate-400 border'}`} style={{ backgroundColor: filtroCargoAtivo === f ? corAtiva : undefined }}>{f}</button>
                            ))}
                        </div>
                    )}
                    <div className="flex justify-between items-center px-1">
                        <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-1.5"><ListFilter size={12} /> Gestão de Equipe</p>
                        <button onClick={onLimparEscala} className="flex items-center gap-1 text-red-500 text-[9px] font-black uppercase hover:bg-red-50 px-2 py-1 rounded-lg"><Eraser size={12} /> Limpar Seleção</button>
                    </div>
                </div>
            )}

            {isVoluntario && (
                <div className="space-y-3">
                    {datasComEscala.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 pb-2">
                            {datasComEscala.map(item => (
                                <button key={item.data} onClick={() => setDataEscala(item.data)} className={`px-2 py-3 rounded-2xl font-bold text-[10px] uppercase transition-all border-2 flex flex-col items-center justify-center gap-1 ${dataEscala === item.data ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-600 border-slate-100 shadow-sm'}`}>
                                    {item.tipo === 'especial' && <Star size={10} className="text-orange-500" />}<span>{item.data.split('-').reverse().slice(0, 2).join('/')}</span>
                                </button>
                            ))}
                        </div>
                    )}
                    {escalaTipo === 'especial' && (
                        <div className="bg-orange-500 text-white p-5 rounded-[30px] shadow-lg flex items-center gap-4">
                            <div className="bg-white/20 p-3 rounded-2xl"><Ticket size={24} /></div>
                            <div><p className="text-[10px] font-black uppercase opacity-80">Evento Especial</p><h4 className="font-black text-base uppercase">{nomeEvento || 'Conferência'}</h4></div>
                        </div>
                    )}
                    <div style={{ backgroundColor: `${corAtiva}10`, borderColor: `${corAtiva}20` }} className="flex items-center gap-3 p-4 rounded-2xl border">
                        <div style={{ backgroundColor: corAtiva }} className="p-2 rounded-lg text-white"><MousePointerClick size={16} /></div>
                        <p className="text-[10px] font-bold text-slate-600 leading-tight">Clique no seu nome para confirmar presença.</p>
                    </div>
                </div>
            )}

            <div className="space-y-3">
                {listaExibida.map(v => {
                    const isSel = selecionados.includes(v.id);
                    const isConf = confirmados.includes(v.id);
                    const isIndisp = v.indisponibilidade?.includes(dataEscala);
                    const isDuplicado = idsEscaladosEmOutros.includes(v.id);
                    const isPedindoTroca = pedidosTroca.includes(v.id);
                    const corDestaque = (escalaTipo === 'especial' && isSel) ? '#F7931E' : corAtiva;
                    const corCard = isPedindoTroca ? '#FFF1F2' : (isConf ? '#10B981' : (isSel ? corDestaque : undefined));

                    return (
                        <VoluntarioCard
                            key={v.id}
                            v={v}
                            isSel={isSel}
                            isConf={isConf}
                            isIndisp={!!isIndisp}
                            isPedindoTroca={isPedindoTroca}
                            corCard={corCard}
                            isDuplicado={isDuplicado}
                            perfil={perfil}
                            corAtiva={corAtiva}
                            onSelect={() => onSetSelecionados((s: string[]) => isSel ? s.filter((i: string) => i !== v.id) : [...s, v.id])}
                            onConfirm={onConfirmacaoVoluntario}
                            onRequestExchange={onSolicitarTroca}
                            onEdit={onEdit}
                            onExchangeLeader={onExchangeLeader}
                            showToast={showToast}
                        />
                    );
                })}
            </div>

            {isAdminOrLider && (
                <div className="fixed bottom-28 left-0 right-0 flex justify-center gap-3 px-8 z-40">
                    <button onClick={onCompartilhar} className="bg-green-500 text-white p-5 rounded-3xl shadow-2xl active:scale-95 transition-all"><Share2 size={24} /></button>
                    <button onClick={onPublicarTudo} disabled={loading} className={`flex-1 text-white p-5 rounded-3xl font-black shadow-2xl flex items-center justify-center gap-3 uppercase text-base transition-with-all ${temAlteracoesPendentes ? 'bg-orange-600 scale-105 ring-4 ring-orange-500/20' : 'bg-slate-400'}`}>{loading ? <Loader2 className="animate-spin" size={20} /> : (<>{temAlteracoesPendentes ? <AlertCircle size={20} /> : <Check size={20} />}{temAlteracoesPendentes ? 'Salvar Alterações' : 'Escala Publicada'}</>)}</button>
                </div>
            )}
        </main>
    );
};
