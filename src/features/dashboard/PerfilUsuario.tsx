import React from 'react';
import { LogOut, UserCircle2, Camera, Phone, Settings, CalendarCheck } from 'lucide-react';
import { obterIconeMinisterio } from '../../constants/design';
import { formatarTelefone } from '../../utils/formatters';

interface PerfilUsuarioProps {
    userNome: string;
    nomeIgreja: string;
    userFoto: string | null;
    userTelefone: string;
    ministerioAtivo: string;
    perfil: string | null;
    onLogout: () => void;
    onUploadFoto: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSetTela: (v: string) => void;
}

export const PerfilUsuario = ({
    userNome,
    nomeIgreja,
    userFoto,
    userTelefone,
    ministerioAtivo,
    perfil,
    onLogout,
    onUploadFoto,
    onSetTela
}: PerfilUsuarioProps) => {
    const isAdmin = perfil === 'admin';

    return (
        <div className="p-6 max-w-md mx-auto animate-in fade-in duration-500 pb-24">
            <div className="h-4" />

            {/* Título centralizado */}
            <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight text-center mb-6">Meu Perfil</h1>

            {/* Card principal do usuário */}
            <div className="bg-white rounded-[40px] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 mb-6">
                <div className="flex flex-col items-center">
                    <div className="relative group">
                        <div className="w-28 h-28 rounded-[35px] overflow-hidden bg-slate-100 border-4 border-white shadow-lg relative">
                            {userFoto ? (
                                <img src={userFoto} alt="Perfil" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-300">
                                    <UserCircle2 size={48} />
                                </div>
                            )}
                        </div>
                        <label className="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 active:scale-95 transition-all">
                            <Camera size={20} />
                            <input type="file" className="hidden" accept="image/*" onChange={onUploadFoto} />
                        </label>
                    </div>

                    <h2 className="mt-6 text-2xl font-black text-slate-800 uppercase tracking-tight">{userNome}</h2>

                    <div className="mt-4 w-full">
                        <div className="text-[10px] font-black uppercase bg-blue-50 text-blue-600 px-5 py-3 rounded-2xl tracking-widest flex items-center justify-center gap-2 border border-blue-100/50">
                            {obterIconeMinisterio(ministerioAtivo || '', 16)}
                            <div className="flex items-center gap-2">
                                <span>{isAdmin ? 'ADMINISTRAÇÃO' : (ministerioAtivo || 'SEM MINISTÉRIO')}</span>
                                <span className="w-1 h-1 bg-blue-200 rounded-full" />
                                <span className="text-[8px] opacity-60 uppercase">{nomeIgreja}</span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full mt-6">
                        <label className="text-[9px] font-black uppercase text-slate-400 text-center mb-2 block">WhatsApp Cadastrado</label>
                        <div className="w-full bg-slate-50 p-4 rounded-2xl font-black border-2 border-slate-100/50 text-slate-600 flex items-center justify-center gap-3">
                            <Phone size={16} className="text-blue-500" />
                            <span className="text-base tracking-tight">{formatarTelefone(userTelefone) || '(00) 00000-0000'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Card: Sua Próxima Escala */}
            <div
                onClick={() => onSetTela('inicio')}
                className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-[32px] text-white shadow-xl shadow-blue-900/20 mb-4 cursor-pointer active:scale-[0.98] transition-all relative overflow-hidden"
            >
                <CalendarCheck size={80} className="absolute -right-4 -bottom-4 opacity-10" />
                <div className="relative z-10">
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-blue-200 mb-1">Acesso Rápido</p>
                    <h3 className="text-lg font-black tracking-tight mb-1">Sua Próxima Escala</h3>
                    <p className="text-[10px] text-blue-200 font-bold">Toque para ver os ministérios e escalas disponíveis</p>
                </div>
            </div>

            <div className="space-y-3 mt-4">
                {isAdmin && (
                    <button
                        onClick={() => onSetTela('config')}
                        className="w-full bg-orange-500 text-white py-5 rounded-[30px] font-black shadow-lg shadow-orange-200 active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-3"
                    >
                        <Settings size={20} />Painel Gestor
                    </button>
                )}

                <button
                    onClick={() => { if (window.confirm("Deseja sair do aplicativo?")) onLogout(); }}
                    className="w-full flex items-center justify-center gap-2 py-6 text-red-500 font-black uppercase tracking-widest active:scale-95 transition-all text-[12px]"
                >
                    <LogOut size={20} /> Sair do Aplicativo
                </button>
            </div>
        </div>
    );
};
