import React, { useState } from 'react';
import { Settings, Home, ShieldCheck, ChevronRight, Camera, Key, Plus, Trash2 } from 'lucide-react';
import { ModalSetor } from './ModalSetor';

interface ConfigProps {
    nomeIgreja: string;
    setNomeIgreja: (v: string) => void;
    igrejaLogo: string | null;
    onUploadLogo: (e: React.ChangeEvent<HTMLInputElement>) => void;
    categorias: string[];
    funcoesPorMinisterio: Record<string, string[]>;
    senhasMinisterios: Record<string, string>;
    lideresPorMinisterio: Record<string, { nome: string, telefone: string }>;
    setCategorias: React.Dispatch<React.SetStateAction<string[]>>;
    setFuncoesPorMinisterio: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
    setSenhasMinisterios: React.Dispatch<React.SetStateAction<Record<string, string>>>;
    setLideresPorMinisterio: React.Dispatch<React.SetStateAction<Record<string, { nome: string, telefone: string }>>>;
    onAutoSave: (dados: {
        ministerios: string[];
        funcoes_ministerios: Record<string, string[]>;
        senhas_ministerios: Record<string, string>;
        lideres_ministerios: Record<string, any>;
    }) => Promise<{ success: boolean; message: string } | undefined>;
    onSaveConfig: () => Promise<{ success: boolean; message: string } | undefined>;
    loading: boolean;
    onSetTela: (v: string) => void;
}

export const Config = ({
    nomeIgreja,
    setNomeIgreja,
    igrejaLogo,
    onUploadLogo,
    categorias,
    funcoesPorMinisterio,
    senhasMinisterios,
    lideresPorMinisterio,
    setCategorias,
    setFuncoesPorMinisterio,
    setSenhasMinisterios,
    setLideresPorMinisterio,
    onAutoSave,
    onSaveConfig,
    loading,
}: ConfigProps) => {
    const [modalSetor, setModalSetor] = useState<{ open: boolean; data: string | null }>({ open: false, data: null });
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
    const [saveMessage, setSaveMessage] = useState('');

    const triggerAutoSave = async (
        ministerios: string[],
        funcoes: Record<string, string[]>,
        senhas: Record<string, string>,
        lideres: Record<string, any>
    ) => {
        setSaveStatus('saving');
        try {
            const res = await onAutoSave({
                ministerios,
                funcoes_ministerios: funcoes,
                senhas_ministerios: senhas,
                lideres_ministerios: lideres
            });
            if (res?.success) {
                setSaveStatus('success');
                setSaveMessage('Salvo automaticamente! ✅');
            } else {
                setSaveStatus('error');
                setSaveMessage(res?.message || 'Erro ao salvar. Tente o botão "Salvar Alterações".');
            }
        } catch (e: any) {
            setSaveStatus('error');
            setSaveMessage('Erro: ' + (e?.message || 'Verifique o console'));
        }
        setTimeout(() => setSaveStatus('idle'), 5000);
    };

    const handleSaveWithFeedback = async () => {
        setSaveStatus('saving');
        try {
            const res = await onSaveConfig();
            if (res?.success) {
                setSaveStatus('success');
                setSaveMessage('Configurações salvas! ✅');
            } else {
                setSaveStatus('error');
                setSaveMessage(res?.message || 'Erro ao salvar');
            }
        } catch (e: any) {
            setSaveStatus('error');
            setSaveMessage('Erro: ' + (e?.message || 'Tente novamente'));
        }
        setTimeout(() => setSaveStatus('idle'), 5000);
    };

    const handleSaveSetor = (dados: {
        nome: string;
        funcoes: string[];
        senha: string;
        nomeOriginal: string | null;
        lider: { nome: string, telefone: string } | null;
    }) => {
        const { nome, funcoes, senha, nomeOriginal, lider } = dados;

        // Calcular tudo ANTES de atualizar o estado (React é assíncrono)
        let novasCategorias = [...categorias];
        let novasFuncoes = { ...funcoesPorMinisterio };
        let novasSenhas = { ...senhasMinisterios };
        let novosLideres = { ...lideresPorMinisterio };

        if (nomeOriginal && nomeOriginal !== nome) {
            // Editando com renomeação
            novasCategorias = novasCategorias.map(c => c === nomeOriginal ? nome : c);
            novasFuncoes[nome] = funcoes;
            delete novasFuncoes[nomeOriginal];
            if (senha) novasSenhas[nome] = senha;
            else delete novasSenhas[nome];
            delete novasSenhas[nomeOriginal];
            if (lider) novosLideres[nome] = lider;
            else delete novosLideres[nome];
            delete novosLideres[nomeOriginal];
        } else {
            // Novo ou edição sem renomear
            if (!nomeOriginal) novasCategorias = [...novasCategorias, nome];
            novasFuncoes[nome] = funcoes;
            if (senha) novasSenhas[nome] = senha;
            else delete novasSenhas[nome];
            if (lider) novosLideres[nome] = lider;
            else delete novosLideres[nome];
        }

        // Atualiza estado local
        setCategorias(novasCategorias);
        setFuncoesPorMinisterio(novasFuncoes);
        setSenhasMinisterios(novasSenhas);
        setLideresPorMinisterio(novosLideres);
        setModalSetor({ open: false, data: null });

        // Auto-salva com os valores NOVOS (não o estado ainda desatualizado)
        triggerAutoSave(novasCategorias, novasFuncoes, novasSenhas, novosLideres);
    };

    const handleRemoveSetor = (cat: string) => {
        if (!window.confirm(`Remover o ministério "${cat}"? As funções associadas também serão removidas.`)) return;

        const novasCategorias = categorias.filter(c => c !== cat);
        const novasFuncoes = { ...funcoesPorMinisterio };
        delete novasFuncoes[cat];
        const novasSenhas = { ...senhasMinisterios };
        delete novasSenhas[cat];
        const novosLideres = { ...lideresPorMinisterio };
        delete novosLideres[cat];

        setCategorias(novasCategorias);
        setFuncoesPorMinisterio(novasFuncoes);
        setSenhasMinisterios(novasSenhas);
        setLideresPorMinisterio(novosLideres);

        triggerAutoSave(novasCategorias, novasFuncoes, novasSenhas, novosLideres);
    };

    return (
        <div className="p-6 max-w-lg mx-auto animate-in fade-in duration-500 pb-32">
            <header className="mb-10 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">Gestão</h1>
                    <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em]">Configurações da Igreja</p>
                </div>
                <div className="w-14 h-14 bg-slate-100 rounded-[22px] flex items-center justify-center text-slate-400">
                    <Settings size={28} />
                </div>
            </header>

            <div className="space-y-8">
                <section className="bg-white p-8 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center transition-all">
                    <div className="relative mb-6">
                        <div className="w-32 h-32 rounded-[45px] bg-slate-50 border-4 border-white shadow-2xl overflow-hidden flex items-center justify-center">
                            {igrejaLogo ? <img src={igrejaLogo} alt="Logo" className="w-full h-full object-cover" /> : <Home size={60} className="text-slate-200" />}
                        </div>
                        <label className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-3 rounded-2xl shadow-xl cursor-pointer hover:scale-110 active:scale-90 transition-transform">
                            <Camera size={20} />
                            <input type="file" className="hidden" accept="image/*" onChange={onUploadLogo} />
                        </label>
                    </div>
                    <div className="w-full">
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 mb-1 block tracking-widest">Nome da Instituição</label>
                        <input
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-black text-[#0A2563] outline-none focus:border-blue-500 transition-all uppercase placeholder:font-medium text-center"
                            value={nomeIgreja} onChange={(e) => setNomeIgreja(e.target.value.toUpperCase())}
                        />
                    </div>
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between px-4">
                        <h2 className="text-[12px] font-black text-slate-800 uppercase tracking-widest">Painéis Laranja (Ministérios)</h2>
                        <button onClick={() => setModalSetor({ open: true, data: null })} className="bg-blue-600 text-white p-2.5 rounded-xl shadow-lg shadow-blue-100"><Plus size={18} /></button>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                        {categorias.map(cat => (
                            <div key={cat} className="bg-white p-5 rounded-[32px] border border-slate-50 shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all">
                                <div onClick={() => setModalSetor({ open: true, data: cat })} className="flex items-center gap-4 flex-1 cursor-pointer">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all"><ChevronRight size={22} /></div>
                                    <div>
                                        <h3 className="font-black text-slate-800 text-base uppercase">{cat}</h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                                            {funcoesPorMinisterio[cat]?.length || 0} Funções • {senhasMinisterios[cat] ? 'Protegido' : 'Livre'}
                                            {lideresPorMinisterio[cat] && ` • Líder: ${lideresPorMinisterio[cat].nome.split(' ')[0]}`}
                                        </p>
                                    </div>
                                </div>
                                <button onClick={() => handleRemoveSetor(cat)} className="p-3 text-slate-200 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-blue-600 p-8 rounded-[40px] text-white shadow-2xl shadow-blue-900/30 relative overflow-hidden group">
                    <ShieldCheck size={120} className="absolute -right-8 -bottom-8 text-white/10 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
                    <div className="relative z-10">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200 mb-2">Segurança Master</p>
                        <h3 className="text-xl font-black mb-4 tracking-tight">Senha Geral da Igreja</h3>
                        <div className="flex bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
                            <Key size={18} className="text-blue-200 mr-3" />
                            <input
                                type="password"
                                className="bg-transparent text-white font-black outline-none w-full placeholder:text-blue-300/50"
                                placeholder="SENHA MESTRE"
                                readOnly
                                value="********"
                            />
                        </div>
                        <p className="mt-4 text-[9px] font-bold text-blue-200 leading-relaxed uppercase">Esta senha permite que você acesse e edite qualquer ministério da igreja.</p>
                    </div>
                </section>

                {saveStatus !== 'idle' && (
                    <div className={`p-4 rounded-2xl font-bold text-center text-sm transition-all ${saveStatus === 'success' ? 'bg-green-50 text-green-700 border-2 border-green-200' :
                            saveStatus === 'error' ? 'bg-red-50 text-red-700 border-2 border-red-200' :
                                'bg-blue-50 text-blue-700 border-2 border-blue-200'
                        }`}>
                        {saveStatus === 'saving' ? '⏳ Salvando no banco de dados...' : saveMessage}
                    </div>
                )}

                <button
                    onClick={handleSaveWithFeedback}
                    disabled={loading || saveStatus === 'saving'}
                    className="w-full bg-[#10B981] text-white py-6 rounded-[35px] font-black shadow-2xl shadow-green-100 active:scale-95 transition-all text-base uppercase tracking-[0.2em] flex items-center justify-center gap-3"
                >
                    {(loading || saveStatus === 'saving') ? <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" /> : 'Salvar Alterações ✨'}
                </button>
            </div>

            {modalSetor.open && (
                <ModalSetor
                    categoriaOriginal={modalSetor.data}
                    categoriasExistentes={categorias}
                    funcoesAtuais={modalSetor.data ? funcoesPorMinisterio[modalSetor.data] || [] : []}
                    senhaAtual={modalSetor.data ? senhasMinisterios[modalSetor.data] || '' : ''}
                    liderAtual={modalSetor.data ? lideresPorMinisterio[modalSetor.data] : null}
                    onClose={() => setModalSetor({ open: false, data: null })}
                    onSave={handleSaveSetor}
                />
            )}
        </div>
    );
};
