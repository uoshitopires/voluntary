import { useState } from 'react';
import { Lock, Key, ChevronLeft, ShieldCheck, HelpCircle } from 'lucide-react';

interface AcessoLiderProps {
    ministeriosParaLider: string[];
    lideresPorMinisterio: Record<string, { nome: string, telefone: string }>;
    userTelefone: string;
    onAcessar: (ministerio: string, senha: string, bypass?: boolean) => void;
    onBack: () => void;
}

export const AcessoLider = ({
    ministeriosParaLider,
    lideresPorMinisterio,
    userTelefone,
    onAcessar,
}: AcessoLiderProps) => {
    const [ministerioSel, setMinisterioSel] = useState('');
    const [senhaLider, setSenhaLider] = useState('');
    const [verSenha, setVerSenha] = useState(false);

    const isLiderByPhone = ministerioSel && lideresPorMinisterio[ministerioSel]?.telefone === userTelefone;

    return (
        <div className="p-6 max-w-lg mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-28">

            {/* Header no estilo referência: ícone à esquerda, texto à direita */}
            <div className="flex items-center gap-5 mb-10 mt-2">
                <div className="w-20 h-20 bg-blue-500 rounded-[28px] flex items-center justify-center text-white shadow-2xl shadow-blue-200 shrink-0">
                    <Lock size={32} strokeWidth={2} />
                </div>
                <div>
                    <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Área do Líder</h1>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] mt-1">Acesso Restrito</p>
                </div>
            </div>

            <div className="space-y-5 w-full">
                <div className="space-y-1.5 px-1">
                    <label className="text-[9px] font-black uppercase text-slate-400 ml-3 tracking-widest">Qual seu Ministério?</label>
                    <div className="relative">
                        <select
                            className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-3xl outline-none focus:border-blue-500 transition-all font-black text-slate-700 appearance-none text-base uppercase"
                            value={ministerioSel}
                            onChange={e => setMinisterioSel(e.target.value)}
                        >
                            <option value="">Selecione para Logar</option>
                            {ministeriosParaLider.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300">
                            <ChevronLeft size={20} className="-rotate-90" />
                        </div>
                    </div>
                </div>

                <div
                    className="space-y-1.5 px-1 transition-all duration-500"
                    style={{ opacity: isLiderByPhone ? 0.4 : 1, pointerEvents: isLiderByPhone ? 'none' : 'auto' }}
                >
                    <label className="text-[9px] font-black uppercase text-slate-400 ml-3 tracking-widest">Senha de Acesso</label>
                    <div className="relative">
                        <input
                            type={verSenha ? "text" : "password"}
                            className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-3xl outline-none focus:border-blue-500 transition-all font-black text-slate-700 placeholder:text-slate-300 text-base"
                            placeholder={isLiderByPhone ? "RECONHECIDO POR TELEFONE" : "DIGITE SUA SENHA"}
                            value={isLiderByPhone ? "********" : senhaLider}
                            onChange={e => setSenhaLider(e.target.value)}
                        />
                        <button
                            onClick={() => setVerSenha(!verSenha)}
                            className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-blue-500 transition-colors"
                        >
                            <Key size={20} />
                        </button>
                    </div>
                    {isLiderByPhone && (
                        <p className="text-[10px] text-green-600 font-black uppercase text-center mt-2 animate-bounce">✓ Líder Identificado!</p>
                    )}
                </div>

                <button
                    onClick={() => isLiderByPhone ? onAcessar(ministerioSel, '', true) : onAcessar(ministerioSel, senhaLider)}
                    className={`w-full ${isLiderByPhone ? 'bg-green-600' : 'bg-[#0A2563]'} text-white py-5 rounded-[28px] font-black shadow-2xl mt-4 active:scale-95 transition-all uppercase tracking-[0.2em] text-[11px] flex items-center justify-center gap-3`}
                >
                    <ShieldCheck size={20} /> {isLiderByPhone ? 'Acesso Liberado!' : 'Validar Liderança'}
                </button>

                <div className="pt-6 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-4 w-full">
                        <div className="h-px bg-slate-100 flex-1" />
                        <span className="text-[8px] font-black text-slate-300 uppercase">Dificuldades?</span>
                        <div className="h-px bg-slate-100 flex-1" />
                    </div>
                    <button className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase hover:text-blue-600 transition-colors">
                        <HelpCircle size={14} /> Esqueci minha senha
                    </button>
                </div>
            </div>
        </div>
    );
};
