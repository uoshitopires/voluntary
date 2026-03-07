import { useState } from 'react';
import { X, Save, Plus, Trash2, Key, Users, User, Phone } from 'lucide-react';
import { formatarTelefone } from '../../utils/formatters';

interface ModalSetorProps {
    categoriaOriginal: string | null;
    categoriasExistentes: string[];
    funcoesAtuais: string[];
    senhaAtual: string;
    liderAtual?: { nome: string, telefone: string } | null;
    onClose: () => void;
    onSave: (dados: { nome: string, funcoes: string[], senha: string, nomeOriginal: string | null, lider: { nome: string, telefone: string } | null }) => void;
}

export const ModalSetor = ({
    categoriaOriginal,
    categoriasExistentes,
    funcoesAtuais,
    senhaAtual,
    liderAtual,
    onClose,
    onSave
}: ModalSetorProps) => {
    const [nome, setNome] = useState(categoriaOriginal || '');
    const [funcoes, setFuncoes] = useState<string[]>(funcoesAtuais || []);
    const [novaFuncao, setNovaFuncao] = useState('');
    const [senha, setSenha] = useState(senhaAtual || '');
    const [nomeLider, setNomeLider] = useState(liderAtual?.nome || '');
    const [telefoneLider, setTelefoneLider] = useState(liderAtual?.telefone || '');

    const handleAddFuncao = () => {
        if (novaFuncao.trim() && !funcoes.includes(novaFuncao.trim().toUpperCase())) {
            setFuncoes([...funcoes, novaFuncao.trim().toUpperCase()]);
            setNovaFuncao('');
        }
    };

    const handleRemoveFuncao = (f: string) => {
        setFuncoes(funcoes.filter(item => item !== f));
    };

    const handleSave = () => {
        if (!nome.trim()) return alert('O nome do ministério é obrigatório');
        const nomeFinal = nome.trim().toUpperCase();

        if (!categoriaOriginal && categoriasExistentes.includes(nomeFinal)) {
            return alert('Este ministério já existe!');
        }

        onSave({
            nome: nomeFinal,
            funcoes,
            senha,
            nomeOriginal: categoriaOriginal,
            lider: (nomeLider.trim() && telefoneLider.trim().length >= 14) ? {
                nome: nomeLider.trim().toUpperCase(),
                telefone: telefoneLider
            } : null
        });
    };

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-end md:items-center justify-center animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-lg rounded-t-[40px] md:rounded-[40px] p-8 shadow-2xl animate-in slide-in-from-bottom-10 duration-500 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-4">
                    <div>
                        <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">
                            {categoriaOriginal ? 'Editar Ministério' : 'Novo Ministério'}
                        </h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Configurações de Setor</p>
                    </div>
                    <button onClick={onClose} className="p-3 bg-slate-50 text-slate-300 rounded-2xl hover:text-red-500 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nome do Ministério/Setor</label>
                        <input
                            type="text"
                            placeholder="EX: LOUVOR"
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-black text-slate-700 outline-none focus:border-orange-500 transition-all uppercase mt-1"
                            value={nome}
                            onChange={e => setNome(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Senha de Acesso (Opcional)</label>
                        <div className="relative mt-1">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"><Key size={18} /></div>
                            <input
                                type="text"
                                placeholder="DEIXE EM BRANCO PARA ACESSO LIVRE"
                                className="w-full bg-slate-50 border-2 border-slate-100 p-4 pl-12 rounded-2xl font-bold text-slate-700 outline-none focus:border-orange-500 transition-all placeholder:text-[10px] placeholder:font-medium"
                                value={senha}
                                onChange={e => setSenha(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="bg-orange-50 p-6 rounded-[30px] border border-orange-100">
                        <div className="flex items-center gap-2 mb-4 text-orange-700">
                            <User size={18} />
                            <h4 className="font-black uppercase tracking-tight text-[13px]">Líder do Ministério (Opcional)</h4>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="text-[11px] font-black uppercase text-orange-500 ml-2 tracking-widest">Nome do Líder</label>
                                <input
                                    type="text"
                                    placeholder="Ex: SILAS DE ABREU"
                                    className="w-full bg-white border border-orange-100 p-4 rounded-xl font-bold text-slate-700 outline-none focus:border-orange-500 transition-all uppercase placeholder:text-[11px]"
                                    value={nomeLider}
                                    onChange={e => setNomeLider(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-black uppercase text-orange-500 ml-2 tracking-widest">Celular (Para Login)</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-300"><Phone size={16} /></div>
                                    <input
                                        type="tel"
                                        placeholder="(99) 99999-9999"
                                        maxLength={15}
                                        className="w-full bg-white border border-orange-100 p-4 pl-12 rounded-xl font-bold text-slate-700 outline-none focus:border-orange-500 transition-all placeholder:text-[11px]"
                                        value={telefoneLider}
                                        onChange={e => {
                                            const val = e.target.value;
                                            setTelefoneLider(formatarTelefone(val));
                                        }}
                                    />
                                </div>
                                <p className="text-[10px] text-orange-600/70 font-bold mt-2 ml-2 italic">Com este número cadastrado, o líder entra direto no painel sem precisar da Mestre.</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-[30px] border border-slate-100">
                        <div className="flex items-center gap-2 mb-4 text-slate-700">
                            <Users size={18} />
                            <h4 className="font-black uppercase tracking-tight text-base">Cargos / Funções</h4>
                        </div>

                        <div className="flex gap-2 mb-4">
                            <input
                                type="text"
                                placeholder="NOVA FUNÇÃO"
                                className="flex-1 bg-white border border-slate-200 p-3 rounded-xl font-bold text-slate-700 outline-none focus:border-blue-500 text-base uppercase"
                                value={novaFuncao}
                                onChange={e => setNovaFuncao(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleAddFuncao()}
                            />
                            <button onClick={handleAddFuncao} className="bg-slate-200 text-slate-600 p-3 rounded-xl hover:bg-slate-300 transition-colors">
                                <Plus size={20} />
                            </button>
                        </div>

                        <div className="space-y-2 max-h-40 overflow-y-auto">
                            {funcoes.length === 0 ? (
                                <p className="text-center text-[10px] font-bold text-slate-400 uppercase py-4">Nenhuma função cadastrada</p>
                            ) : funcoes.map(f => (
                                <div key={f} className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                    <span className="font-bold text-slate-700 text-base uppercase">{f}</span>
                                    <button onClick={() => handleRemoveFuncao(f)} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        className="w-full bg-blue-600 text-white p-5 rounded-[28px] font-black shadow-xl shadow-blue-100 flex items-center justify-center gap-3 uppercase text-base tracking-[0.1em] active:scale-95 transition-all mt-4"
                    >
                        <Save size={20} /> Salvar Setor
                    </button>
                </div>
            </div>
        </div>
    );
};
