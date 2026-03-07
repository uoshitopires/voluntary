import React, { useState } from 'react';
import { ChevronLeft, Camera, Lock, Key } from 'lucide-react';
import { formatarTelefone } from '../../utils/formatters';

interface CadastroIgrejaProps {
    onBack: () => void;
    onCadastro: (dados: any) => void;
    loading: boolean;
}

export const CadastroIgreja = ({ onBack, onCadastro, loading }: CadastroIgrejaProps) => {
    const [nomeNovaIgreja, setNomeNovaIgreja] = useState('');
    const [nomePastor, setNomePastor] = useState('');
    const [nomeAdmin, setNomeAdmin] = useState('');
    const [telefoneAdmin, setTelefoneAdmin] = useState('');
    const [emailAdmin, setEmailAdmin] = useState('');
    const [senhaCadastro, setSenhaCadastro] = useState('');
    const [verSenha, setVerSenha] = useState(false);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [arquivoLogo, setArquivoLogo] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setArquivoLogo(file);
            const reader = new FileReader();
            reader.onloadend = () => setLogoPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleFinalizar = () => {
        onCadastro({
            nomeNovaIgreja,
            nomePastor,
            nomeAdmin,
            telefoneAdmin,
            emailAdmin,
            senhaCadastro,
            arquivoLogo
        });
    };

    return (
        <div className="fixed inset-0 w-full bg-white z-[10000] overflow-y-auto animate-in fade-in duration-500">
            <button onClick={onBack} className="absolute top-8 left-8 p-2 text-slate-400 hover:text-[#1A2B4C] transition-colors z-50">
                <ChevronLeft size={32} />
            </button>
            <div className="w-full max-w-md mx-auto px-8 py-12 flex flex-col items-center">
                <div className="text-center mb-10 w-full">
                    <div className="flex justify-center mb-8 relative">
                        <label className="relative cursor-pointer group">
                            <div className="w-40 h-40 bg-white rounded-[40px] flex items-center justify-center overflow-hidden shadow-2xl shadow-slate-200 border border-slate-50 relative z-10 transition-transform active:scale-95">
                                {logoPreview ? (
                                    <img src={logoPreview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-16 h-16 rounded-full border-[3px] border-slate-200 flex items-center justify-center text-slate-300">
                                        <span className="text-4xl font-light">+</span>
                                    </div>
                                )}
                            </div>
                            <div className="absolute -bottom-2 -right-2 bg-[#FF6B00] text-white w-14 h-14 rounded-full shadow-lg border-[6px] border-white z-20 flex items-center justify-center">
                                <Camera size={24} />
                            </div>
                            <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                        </label>
                    </div>
                    <h2 className="text-[28px] font-black text-[#1A2B4C] uppercase tracking-tighter mb-1">Nova Igreja</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Defina a identidade da sua igreja</p>
                </div>
                <div className="space-y-4 w-full">
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nome da Instituição</label>
                        <input
                            type="text" placeholder="NOME DA IGREJA"
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                            value={nomeNovaIgreja} onChange={(e) => setNomeNovaIgreja(e.target.value.toUpperCase())}
                        />
                    </div>
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nome do Pastor</label>
                        <input
                            type="text" placeholder="NOME COMPLETO DO PASTOR"
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                            value={nomePastor} onChange={(e) => setNomePastor(e.target.value.toUpperCase())}
                        />
                    </div>
                    <div className="pt-4 pb-2">
                        <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest ml-4">Gerenciamento do App</p>
                    </div>
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nome do Administrador</label>
                        <input
                            type="text" placeholder="QUEM VAI GERENCIAR O APP?"
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                            value={nomeAdmin} onChange={(e) => setNomeAdmin(e.target.value.toUpperCase())}
                        />
                    </div>
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">WhatsApp / Celular</label>
                        <input
                            type="text" placeholder="(99) 99999-9999"
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium"
                            value={telefoneAdmin} onChange={(e) => setTelefoneAdmin(formatarTelefone(e.target.value))} maxLength={15}
                        />
                    </div>
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">E-mail Administrativo</label>
                        <input
                            type="email" placeholder="EMAIL@EXEMPLO.COM"
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-orange-500 transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                            value={emailAdmin} onChange={(e) => setEmailAdmin(e.target.value.toLowerCase())}
                        />
                    </div>
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Senha</label>
                        <div className="relative">
                            <input
                                type={verSenha ? "text" : "password"} placeholder="CRIAR SENHA"
                                className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium"
                                value={senhaCadastro} onChange={(e) => setSenhaCadastro(e.target.value)} autoCapitalize="none" autoCorrect="off"
                            />
                            <button
                                type="button" onClick={() => setVerSenha(!verSenha)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-500 transition-colors p-2"
                            >
                                {verSenha ? <Lock size={20} /> : <Key size={20} />}
                            </button>
                        </div>
                        <p className="text-[8px] font-bold text-slate-400 mt-2 ml-4 uppercase tracking-tighter">
                            * Você usará seu <span className="text-orange-500">WhatsApp</span> e esta senha para logar.
                        </p>
                    </div>
                    <button
                        onClick={handleFinalizar}
                        disabled={loading}
                        className="w-full bg-[#FF6B00] text-white py-5 rounded-2xl font-black shadow-lg shadow-orange-100 mt-6 active:scale-95 transition-transform uppercase tracking-widest text-base disabled:opacity-50"
                    >
                        {loading ? 'PROCESSANDO...' : 'FINALIZAR E GERAR ID'}
                    </button>
                </div>
            </div>
        </div>
    );
};
