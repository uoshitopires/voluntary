import React from 'react';
import { ShieldCheck, Search, Filter, Mail, Trash2, Edit3 } from 'lucide-react';
import type { Voluntario } from '../../types';

interface ListaGeralMembrosProps {
    voluntarios: Voluntario[];
    busca: string;
    setBusca: (v: string) => void;
    onEdit: (v: Voluntario) => void;
    onDelete: (id: string) => void;
    onBack: () => void;
}

export const ListaGeralMembros = ({
    voluntarios,
    busca,
    setBusca,
    onEdit,
    onDelete,
    onBack
}: ListaGeralMembrosProps) => {
    const filtered = voluntarios.filter(v =>
        v.nome.toLowerCase().includes(busca.toLowerCase()) ||
        (v.ministerio && v.ministerio.toLowerCase().includes(busca.toLowerCase()))
    );

    return (
        <div className="p-6 max-w-lg mx-auto animate-in fade-in duration-500 pb-32">
            <header className="flex flex-col items-center text-center mb-8">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-100 mb-4">
                    <ShieldCheck size={24} />
                </div>
                <h1 className="text-2xl font-black text-slate-800 tracking-tight">Membros</h1>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Listagem Geral da Igreja</p>
            </header>

            <div className="bg-white p-3 rounded-[28px] border-2 border-slate-100 flex items-center gap-3 mb-8 shadow-sm focus-within:border-blue-500 transition-colors">
                <Search size={20} className="ml-3 text-slate-300" />
                <input
                    className="flex-1 outline-none font-bold text-base text-slate-700 bg-transparent placeholder:text-slate-300"
                    placeholder="Buscar por nome ou ministério..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />
                <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-blue-600 transition-colors">
                    <Filter size={18} />
                </button>
            </div>

            <div className="space-y-3">
                {filtered.map(v => (
                    <div key={v.id} className="bg-white p-5 rounded-[32px] border border-slate-50 shadow-sm flex items-center justify-between group hover:border-blue-100 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 overflow-hidden">
                                {v.foto ? <img src={v.foto} className="w-full h-full object-cover" /> : <div className="font-black text-lg text-slate-200">{v.nome.charAt(0)}</div>}
                            </div>
                            <div>
                                <h3 className="font-black text-slate-800 text-base group-hover:text-blue-600 transition-colors">{v.nome}</h3>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-0.5">{v.ministerio} • {v.funcao || 'VOLUNTÁRIO'}</p>
                                <div className="flex gap-2 mt-2">
                                    {v.telefone && <div className="text-[8px] bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-bold">WHATSAPP</div>}
                                    {v.email && <div className="text-[8px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold uppercase">E-MAIL</div>}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <button onClick={() => onEdit(v)} className="p-3 text-slate-300 hover:text-blue-500 transition-colors"><Edit3 size={18} /></button>
                            <button onClick={() => onDelete(v.id)} className="p-3 text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                        </div>
                    </div>
                ))}
                {filtered.length === 0 && (
                    <div className="py-20 text-center opacity-30 flex flex-col items-center gap-4">
                        <Mail size={48} strokeWidth={1} />
                        <p className="font-black text-base uppercase tracking-[0.2em]">Nenhum membro encontrado</p>
                    </div>
                )}
            </div>
        </div>
    );
};
