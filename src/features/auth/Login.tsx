import React, { useState } from 'react';
import { ChevronLeft, Lock, Key } from 'lucide-react';
import { LOGO_PADRAO } from '../../constants/design';
import { formatarTelefone } from '../../utils/formatters';

interface LoginProps {
    onBack: () => void;
    onLogin: (input: string, senha: string) => void;
    onGoToCadastro: () => void;
    onGoToCadastroIgreja: () => void;
    loading: boolean;
    telefoneLogin: string;
    setTelefoneLogin: (v: string) => void;
    senhaLogin: string;
    setSenhaLogin: (v: string) => void;
}

export const Login = ({
    onBack,
    onLogin,
    onGoToCadastro,
    onGoToCadastroIgreja,
    loading,
    telefoneLogin,
    setTelefoneLogin,
    senhaLogin,
    setSenhaLogin
}: LoginProps) => {
    const [verSenha, setVerSenha] = useState(false);

    return (
        <div className="fixed inset-0 w-full bg-white z-[600] overflow-y-auto animate-in fade-in duration-500">
            <button onClick={onBack} className="absolute top-8 left-8 p-2 text-slate-400 hover:text-blue-600 transition-colors z-50">
                <ChevronLeft size={32} />
            </button>
            <div className="min-h-full w-full max-w-md mx-auto px-8 py-12 flex flex-col items-center justify-center">
                <div className="text-center mb-10 w-full">
                    <img src={LOGO_PADRAO} alt="Voluntary" className="w-40 mx-auto mb-6" />
                    <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Acessar Conta</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Bem-vindo de volta</p>
                </div>

                <div className="w-full space-y-4">
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Celular (ID)</label>
                        <input
                            type="text" placeholder="DIGITE SEU CELULAR"
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-blue-500 transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                            value={telefoneLogin} onChange={(e) => setTelefoneLogin(formatarTelefone(e.target.value))} maxLength={15}
                        />
                    </div>
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Sua Senha</label>
                        <div className="relative">
                            <input
                                type={verSenha ? "text" : "password"} placeholder="DIGITE SUA SENHA"
                                className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-blue-500 transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium"
                                value={senhaLogin} onChange={(e) => setSenhaLogin(e.target.value)} autoCapitalize="none" autoCorrect="off" spellCheck="false"
                            />
                            <button type="button" onClick={() => setVerSenha(!verSenha)} className="absolute right-4 top-[50%] -translate-y-1/2 text-slate-400 hover:text-blue-500 transition-colors p-2">
                                {verSenha ? <Lock size={20} /> : <Key size={20} />}
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={() => onLogin(telefoneLogin, senhaLogin)}
                        disabled={loading}
                        className="w-full bg-orange-500 text-white py-5 rounded-2xl font-black shadow-lg shadow-orange-200 mt-6 active:scale-95 transition-transform uppercase tracking-widest flex items-center justify-center gap-2 text-base disabled:opacity-50"
                    >
                        {loading ? 'CARREGANDO...' : 'ENTRAR NO SISTEMA'}
                    </button>

                    <div className="pt-8 space-y-4">
                        <button onClick={onGoToCadastro} className="w-full text-center text-blue-600 font-black text-[10px] uppercase tracking-widest">Ainda não tenho cadastro como Voluntário</button>
                        <div className="flex items-center gap-4 py-2">
                            <div className="h-[1px] bg-slate-100 flex-1"></div>
                            <span className="text-[8px] font-black text-slate-300 uppercase">OU</span>
                            <div className="h-[1px] bg-slate-100 flex-1"></div>
                        </div>
                        <button onClick={onGoToCadastroIgreja} className="w-full text-center text-orange-500 font-black text-[10px] uppercase tracking-widest">Sou Líder e quero cadastrar minha Igreja</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
