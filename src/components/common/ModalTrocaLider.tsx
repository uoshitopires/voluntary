import React from 'react';
import { X, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Voluntario } from '../../types';

interface ModalTrocaLiderProps {
    voluntario: Voluntario;
    onClose: () => void;
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
    outrosVoluntariosDisponiveis: Voluntario[];
}

export const ModalTrocaLider = ({
    voluntario,
    onClose,
    onApprove,
    onReject,
    outrosVoluntariosDisponiveis
}: ModalTrocaLiderProps) => {
    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[600] flex items-center justify-center p-8 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-sm rounded-[45px] p-10 shadow-2xl relative overflow-hidden animate-in zoom-in-95">
                <button onClick={onClose} className="absolute top-8 right-8 text-slate-300 hover:text-red-500 transition-all"><X size={28} /></button>

                <div className="text-center space-y-6">
                    <div className="bg-red-50 w-20 h-20 rounded-[30px] flex items-center justify-center text-red-500 mx-auto animate-pulse">
                        <RefreshCw size={40} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black text-slate-800 tracking-tighter uppercase">Pedido de Troca</h3>
                        <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mt-1">{voluntario.nome} não poderá servir</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-[35px] text-left border border-slate-100 flex items-center gap-4">
                        <AlertTriangle className="text-orange-500 flex-shrink-0" size={24} />
                        <p className="text-[10px] font-bold text-slate-500 leading-tight uppercase tracking-tight">O voluntário declarou-se impossibilitado de servir nesta escala. Você deseja buscar um substituto ou apenas remover?</p>
                    </div>

                    <div className="space-y-3 pt-4">
                        <button
                            onClick={() => onApprove(voluntario.id)}
                            className="w-full bg-slate-900 text-white p-5 rounded-[22px] font-black uppercase text-[10px] tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
                        >
                            <CheckCircle2 size={18} className="text-green-400" /> Aprovar e Remover
                        </button>
                        <button
                            onClick={() => onReject(voluntario.id)}
                            className="w-full bg-white border-2 border-slate-100 text-slate-400 p-5 rounded-[22px] font-black uppercase text-[10px] tracking-[0.2em] active:scale-95 transition-all"
                        >
                            Manter na Escala
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
