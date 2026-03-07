import { useState } from 'react';
import { ChevronLeft, ChevronDown, Lock, Key } from 'lucide-react';
import { LOGO_PADRAO } from '../../constants/design';
import { formatarTelefone } from '../../utils/formatters';

interface CadastroVoluntarioProps {
    onBack: () => void;
    ministeriosDisponiveis: string[];
    onCadastro: (dados: any) => void;
    onGoToCadastroIgreja: () => void;
    loading: boolean;
    idIgrejaVinculo: string;
    setIdIgrejaVinculo: (v: string) => void;
}

export const CadastroVoluntario = ({
    onBack,
    ministeriosDisponiveis,
    onCadastro,
    onGoToCadastroIgreja,
    loading,
    idIgrejaVinculo,
    setIdIgrejaVinculo
}: CadastroVoluntarioProps) => {
    const [cadastroNome, setCadastroNome] = useState('');
    const [telefoneCadastro, setTelefoneCadastro] = useState('');
    const [dataNascimento, setDataNascimento] = useState('');
    const [ministerioSelecionado, setMinisterioSelecionado] = useState('');
    const [senhaCadastro, setSenhaCadastro] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [verSenha, setVerSenha] = useState(false);

    const formatarData = (v: string) => {
        v = v.replace(/\D/g, "");
        if (v.length > 8) v = v.slice(0, 8);
        v = v.replace(/(\d{2})(\d)/, "$1/$2");
        v = v.replace(/(\d{2})(\d)/, "$1/$1/$2"); // Correction for display
        // Re-doing a cleaner one:
        const d = v.replace(/\D/g, "");
        let res = d;
        if (d.length > 2) res = d.substring(0, 2) + '/' + d.substring(2);
        if (d.length > 4) res = d.substring(0, 2) + '/' + d.substring(2, 4) + '/' + d.substring(4, 8);
        return res;
    };

    const handleFinalizar = () => {
        onCadastro({
            cadastroNome,
            telefoneCadastro,
            dataNascimento,
            idIgrejaVinculo,
            senhaCadastro,
            confirmarSenha,
            ministerioSelecionado
        });
    };

    return (
        <div className="fixed inset-0 w-full bg-white z-[10000] overflow-y-auto animate-in fade-in duration-500">
            <button onClick={onBack} className="absolute top-8 left-8 p-2 text-slate-400 hover:text-blue-600 transition-colors z-50">
                <ChevronLeft size={28} />
            </button>
            <div className="min-h-full w-full max-w-md mx-auto px-8 py-12 flex flex-col items-center justify-center">
                <div className="text-center mb-10 w-full">
                    <img src={LOGO_PADRAO} alt="Voluntary" className="w-32 mx-auto mb-4" />
                    <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Novo Voluntário</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Faça parte do time</p>
                </div>
                <div className="w-full space-y-4">
                    <div>
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nome Completo</label>
                        <input
                            type="text" placeholder="DIGITE SEU NOME COMPLETO"
                            className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl outline-none focus:border-blue-500 transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                            value={cadastroNome} onChange={(e) => setCadastroNome(e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3 w-full">
                        <div className="flex flex-col">
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Celular (ID)</label>
                            <input
                                type="text" placeholder="APENAS NÚMEROS"
                                className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                                value={telefoneCadastro} onChange={(e) => setTelefoneCadastro(formatarTelefone(e.target.value))} maxLength={15}
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Nascimento</label>
                            <input
                                type="text" placeholder="DDMMAAAA"
                                className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                                value={dataNascimento} onChange={(e) => setDataNascimento(formatarData(e.target.value))}
                            />
                        </div>
                    </div>
                    <div className="mt-3">
                        <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">ID da Igreja</label>
                        <input
                            type="text" placeholder="ID FORNECIDO PELA IGREJA"
                            className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium uppercase"
                            value={idIgrejaVinculo} onChange={(e) => setIdIgrejaVinculo(e.target.value)}
                        />
                    </div>
                    {ministeriosDisponiveis.length > 0 && (
                        <div className="space-y-1 animate-in fade-in slide-in-from-top-2">
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Escolha seu Ministério</label>
                            <div className="relative">
                                <select
                                    className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-blue-100 focus:border-blue-500 outline-none appearance-none font-bold text-slate-700 text-[12px]"
                                    value={ministerioSelecionado} onChange={(e) => setMinisterioSelecionado(e.target.value)}
                                >
                                    <option value="" className="text-[10px]">SELECIONE O MINISTÉRIO</option>
                                    {ministeriosDisponiveis.map(m => (<option key={m} value={m}>{m.toUpperCase()}</option>))}
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-blue-500"><ChevronDown size={20} /></div>
                            </div>
                        </div>
                    )}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Senha</label>
                            <div className="relative">
                                <input
                                    type={verSenha ? "text" : "password"} placeholder="CRIAR SENHA"
                                    className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium"
                                    value={senhaCadastro} onChange={(e) => setSenhaCadastro(e.target.value)} autoCapitalize="none" autoCorrect="off"
                                />
                                <button type="button" onClick={() => setVerSenha(!verSenha)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-500 transition-colors p-1">
                                    {verSenha ? <Lock size={18} /> : <Key size={18} />}
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className="text-[9px] font-black uppercase text-slate-400 ml-4 tracking-widest">Confirmar</label>
                            <div className="relative">
                                <input
                                    type={verSenha ? "text" : "password"} placeholder="REPETIR SENHA"
                                    className="w-full bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 placeholder:text-[10px] placeholder:font-medium"
                                    value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} autoCapitalize="none" autoCorrect="off"
                                />
                                <button type="button" onClick={() => setVerSenha(!verSenha)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-500 transition-colors p-1">
                                    {verSenha ? <Lock size={18} /> : <Key size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={handleFinalizar}
                        disabled={loading}
                        className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-200 mt-4 active:scale-95 transition-transform uppercase tracking-widest text-base disabled:opacity-50"
                    >
                        {loading ? 'CADASTRANDO...' : 'FINALIZAR CADASTRO'}
                    </button>
                    <button
                        onClick={onGoToCadastroIgreja}
                        className="w-full text-center text-orange-500 font-black text-[10px] uppercase tracking-widest mt-6 px-4 leading-tight mb-4"
                    >
                        Sou Líder e quero cadastrar minha Igreja
                    </button>
                </div>
            </div>
        </div>
    );
};
