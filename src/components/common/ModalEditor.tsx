import React from 'react';
import { X, Save, Trash2, Shield, User, Smartphone, Calendar, Briefcase, Lock } from 'lucide-react';
import type { Voluntario } from '../../types';
import { formatarTelefone } from '../../utils/formatters';

interface ModalEditorProps {
    voluntario: Partial<Voluntario>;
    onClose: () => void;
    onSave: (v: Partial<Voluntario>) => void;
    onDelete?: (id: string) => void;
    categorias: string[];
    funcoesPorMinisterio: Record<string, string[]>;
}

export const ModalEditor = ({
    voluntario,
    onClose,
    onSave,
    onDelete,
    categorias,
    funcoesPorMinisterio
}: ModalEditorProps) => {
    const [dados, setDados] = React.useState<Partial<Voluntario>>(voluntario);

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-end md:items-center justify-center animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-lg rounded-t-[40px] md:rounded-[40px] p-8 shadow-2xl animate-in slide-in-from-bottom-10 duration-500 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-4">
                    <div><h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">{voluntario.id ? 'Editar Membro' : 'Novo Membro'}</h3><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Gestão de Cadastro</p></div>
                    <button onClick={onClose} className="p-3 bg-slate-50 text-slate-300 rounded-2xl hover:text-red-500 transition-colors"><X size={24} /></button>
                </div>

                <div className="space-y-5">
                    <div className="space-y-1">
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nome Completo</label>
                        <div className="relative flex items-center bg-slate-50 rounded-2xl border-2 border-slate-100 focus-within:border-blue-500 transition-all">
                            <div className="pl-4 text-slate-300"><User size={18} /></div>
                            <input className="w-full p-4 font-bold text-slate-700 outline-none bg-transparent uppercase" value={dados.nome || ''} onChange={e => setDados({ ...dados, nome: e.target.value })} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">WhatsApp</label>
                            <div className="relative flex items-center bg-slate-50 rounded-2xl border-2 border-slate-100 focus-within:border-blue-500 transition-all">
                                <div className="pl-4 text-slate-300"><Smartphone size={18} /></div>
                                <input className="w-full p-4 font-bold text-slate-700 outline-none bg-transparent" value={dados.whatsapp || dados.telefone || ''} onChange={e => { const v = formatarTelefone(e.target.value); setDados({ ...dados, whatsapp: v, telefone: v }); }} maxLength={15} />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nascimento</label>
                            <div className="relative flex items-center bg-slate-50 rounded-2xl border-2 border-slate-100 focus-within:border-blue-500 transition-all">
                                <div className="pl-4 text-slate-300"><Calendar size={18} /></div>
                                <input className="w-full p-4 font-bold text-slate-700 outline-none bg-transparent" placeholder="DD/MM/AAAA" value={dados.data_nascimento || ''} onChange={e => setDados({ ...dados, data_nascimento: e.target.value })} />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Ministério</label>
                            <select className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 font-bold text-slate-700 outline-none text-base uppercase" value={dados.ministerio || ''} onChange={e => setDados({ ...dados, ministerio: e.target.value })}>
                                <option value="">Selecione</option>
                                {categorias.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Função</label>
                            <select className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 font-bold text-slate-700 outline-none text-base uppercase" value={dados.funcao || ''} onChange={e => setDados({ ...dados, funcao: e.target.value })}>
                                <option value="">Selecione</option>
                                {dados.ministerio && funcoesPorMinisterio[dados.ministerio]?.map(f => <option key={f} value={f}>{f}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nível de Acesso</label>
                        <div className="bg-slate-50 p-1 rounded-2xl border-2 border-slate-100 flex">
                            <button onClick={() => setDados({ ...dados, nivel: 'voluntario' })} className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${dados.nivel === 'voluntario' ? 'bg-white shadow-md text-slate-800' : 'text-slate-400'}`}>
                                <User size={16} /><span className="text-[8px] font-black uppercase mt-1">Voluntário</span>
                            </button>
                            <button onClick={() => setDados({ ...dados, nivel: 'lider' })} className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${dados.nivel === 'lider' ? 'bg-orange-500 shadow-md text-white' : 'text-slate-400'}`}>
                                <Shield size={16} /><span className="text-[8px] font-black uppercase mt-1">Líder</span>
                            </button>
                            <button onClick={() => setDados({ ...dados, nivel: 'admin' })} className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${dados.nivel === 'admin' ? 'bg-blue-600 shadow-md text-white' : 'text-slate-400'}`}>
                                <Lock size={16} /><span className="text-[8px] font-black uppercase mt-1">Admin</span>
                            </button>
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        {voluntario.id && onDelete && (<button onClick={() => onDelete(voluntario.id!)} className="p-5 bg-red-50 text-red-500 rounded-[28px] hover:bg-red-100 transition-colors"><Trash2 size={24} /></button>)}
                        <button
                            onClick={() => onSave(dados)}
                            className="flex-1 bg-green-500 text-white p-5 rounded-[28px] font-black shadow-xl shadow-green-100 flex items-center justify-center gap-3 uppercase text-base tracking-[0.1em] active:scale-95 transition-all"
                        >
                            <Save size={20} /> Salvar Membro
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
