import React from 'react';
import { Users, Info, UserPlus, CheckCircle2, X } from 'lucide-react';
import type { Voluntario } from '../../types';

interface GestaoMembrosProps {
    ministerioAtivo: string;
    corAtiva: string;
    voluntarios: Voluntario[];
    onAprovar: (v: Voluntario) => void;
    onRejeitar: (id: string) => void;
    onEdit: (v: Voluntario) => void;
}

export const GestaoMembros = ({
    ministerioAtivo,
    corAtiva,
    voluntarios,
    onAprovar,
    onRejeitar,
    onEdit
}: GestaoMembrosProps) => {
    const pendentes = voluntarios.filter(v => v.status === 'pendente');
    const aprovados = voluntarios.filter(v => v.status === 'ativo');

    return (
        <div className="p-6 max-w-md mx-auto animate-in fade-in slide-in-from-right-4 duration-500 pb-32">
            <header className="mb-8 text-center">
                <h1 className="text-2xl font-black text-slate-800">Equipe</h1>
                <p style={{ color: corAtiva }} className="text-[10px] font-black uppercase tracking-widest">{ministerioAtivo}</p>
            </header>

            {pendentes.length > 0 && (
                <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                        <h2 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Aguardando Aprovação ({pendentes.length})</h2>
                    </div>
                    {pendentes.map(v => (
                        <div key={v.id} className="bg-white p-5 rounded-[30px] border-2 border-orange-100 shadow-sm flex items-center justify-between animate-in zoom-in duration-300">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500"><UserPlus size={20} /></div>
                                <div><p className="font-bold text-slate-800">{v.nome}</p><p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{v.funcao || 'Interessado'}</p></div>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => onRejeitar(v.id)} className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-colors"><X size={18} /></button>
                                <button onClick={() => onAprovar(v)} className="p-3 bg-green-500 text-white rounded-2xl shadow-lg shadow-green-100 active:scale-90 transition-all"><CheckCircle2 size={18} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="space-y-3">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Membros Ativos ({aprovados.length})</h2>
                    <Users size={14} className="text-slate-300" />
                </div>

                {aprovados.length === 0 ? (
                    <div className="p-10 text-center bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
                        <Info className="mx-auto text-slate-300 mb-3" size={32} />
                        <p className="text-base font-bold text-slate-400">Nenhum membro aprovado ainda.</p>
                    </div>
                ) : (
                    aprovados.map(v => (
                        <div key={v.id} onClick={() => onEdit(v)} className="bg-white p-4 rounded-[25px] border border-slate-100 shadow-sm flex items-center justify-between active:scale-95 transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><Users size={18} /></div>
                                <div><p className="text-base font-bold text-slate-700">{v.nome}</p><p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">{v.funcao || 'Sem função'}</p></div>
                            </div>
                            <div className="bg-green-50 text-green-500 text-[8px] font-black px-3 py-1 rounded-full uppercase">Ativo</div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
