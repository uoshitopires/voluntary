import React from 'react';
import {
    Users, Check, Trash2, Phone, Edit3, RefreshCw, UserPlus, CalendarOff, AlertTriangle
} from 'lucide-react';
import type { Voluntario } from '../../types';

interface VoluntarioCardProps {
    v: Voluntario;
    isSel: boolean;
    isConf: boolean;
    isIndisp: boolean;
    isPedindoTroca: boolean;
    corCard?: string;
    isDuplicado: boolean;
    perfil: 'admin' | 'lider' | 'voluntario' | null;
    corAtiva: string;
    onSelect: (v: Voluntario) => void;
    onConfirm: (id: string, nome: string) => void;
    onRequestExchange: (id: string, nome: string) => void;
    onEdit: (v: Voluntario) => void;
    onExchangeLeader: (v: Voluntario) => void;
    showToast: (msg: string, tipo?: 'sucesso' | 'erro' | 'aviso') => void;
}

export const VoluntarioCard = React.memo(({
    v, isSel, isConf, isIndisp, isPedindoTroca, corCard, isDuplicado,
    perfil, corAtiva,
    onSelect, onConfirm, onRequestExchange, onEdit, onExchangeLeader, showToast
}: VoluntarioCardProps) => {
    return (
        <div
            className={`p-4 rounded-[28px] border-2 flex items-center justify-between transition-all ${isIndisp ? 'opacity-40 bg-slate-100 grayscale' :
                isPedindoTroca ? 'border-red-500 animate-pulse' :
                    isSel ? 'text-white border-transparent shadow-md scale-[1.01]' : 'bg-white border-white'
                }`}
            style={{ backgroundColor: corCard }}
        >
            <div
                className="flex items-center gap-3 flex-1 cursor-pointer"
                onClick={() => {
                    if ((perfil === 'lider' || perfil === 'admin') && !isIndisp) {
                        if (isPedindoTroca) {
                            onExchangeLeader(v);
                        } else {
                            onSelect(v);
                            if (isDuplicado && !isSel) showToast("Aviso: Voluntário já escalado em outro setor.");
                        }
                    }

                    if (perfil === 'voluntario' && isSel && !isIndisp && !isPedindoTroca) {
                        onConfirm(v.id, v.nome);
                    }

                    if (isIndisp) {
                        showToast(`${v.nome} está indisponível nesta data.`, "aviso");
                    }
                }}
            >
                <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center ${isSel ? 'bg-white/20' : 'bg-slate-50'}`}
                    style={{ color: !isSel ? corAtiva : 'white' }}
                >
                    {isIndisp ? <CalendarOff size={20} /> :
                        isPedindoTroca ? <RefreshCw className="animate-spin text-red-600" size={20} /> :
                            isSel ? (isConf ? <Check size={24} className="text-white" /> : <Check size={22} />) :
                                <Users size={18} />}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <p className={`font-bold text-base ${isPedindoTroca ? 'text-red-700' : ''}`}>{v.nome} {isConf && !isPedindoTroca && '👍'}</p>
                        {!isSel && isDuplicado && <AlertTriangle size={14} className="text-orange-500" title="Já escalado em outro ministério" />}
                    </div>
                    <p className={`text-[9px] uppercase font-black ${isSel && !isPedindoTroca ? 'text-white/60' : 'text-slate-400'}`}>
                        {isPedindoTroca ? 'TROCA SOLICITADA' : (v.funcao || 'Voluntário')}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-1">
                {perfil === 'voluntario' && isSel && !isPedindoTroca && !isConf && !isIndisp && (
                    <button onClick={(e) => { e.stopPropagation(); onRequestExchange(v.id, v.nome); }} className="bg-white/20 p-2 rounded-xl text-white hover:bg-white/40"><RefreshCw size={18} /></button>
                )}

                {(perfil === 'lider' || perfil === 'admin') && isPedindoTroca && (
                    <button onClick={(e) => { e.stopPropagation(); onExchangeLeader(v); }} className="bg-red-600 text-white p-2.5 rounded-xl shadow-lg hover:scale-105 transition-all"><UserPlus size={20} /></button>
                )}

                {(perfil === 'lider' || perfil === 'admin') && v.telefone && (
                    <a href={`https://wa.me/${v.telefone.replace(/\D/g, '')}`} target="_blank" className={`p-2.5 ${isSel && !isPedindoTroca ? 'text-white' : 'text-green-500'}`}>
                        <Phone size={18} />
                    </a>
                )}

                {(perfil === 'lider' || perfil === 'admin') && (
                    <button onClick={(e) => { e.stopPropagation(); onEdit(v); }} className="p-2.5 opacity-70">
                        <Edit3 size={18} />
                    </button>
                )}
            </div>
        </div>
    );
});
