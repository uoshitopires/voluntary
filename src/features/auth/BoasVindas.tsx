import React from 'react';
import { Rocket } from 'lucide-react';

interface BoasVindasProps {
    onAcessar: () => void;
    onCadastrarIgreja: () => void;
}

export const BoasVindas = ({ onAcessar, onCadastrarIgreja }: BoasVindasProps) => {
    return (
        <div className="fixed inset-0 bg-white z-[9999] flex flex-col justify-between p-10 overflow-hidden">
            <div className="h-4"></div>
            <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-1000">
                <img
                    src="/logo.png"
                    alt="Logo Fluxo Igreja"
                    className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_20px_50px_rgba(10,37,99,0.15)]"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
            </div>
            <div className="w-full max-w-xs mx-auto space-y-4 pb-8 animate-in slide-in-from-bottom-10 duration-700">
                <button
                    onClick={onAcessar}
                    className="w-full bg-[#0A2563] text-white p-5 rounded-[24px] font-black text-[12px] uppercase tracking-[2px] shadow-2xl shadow-blue-900/30 active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                    Acessar Painel <Rocket size={18} />
                </button>
                <button
                    onClick={onCadastrarIgreja}
                    className="w-full bg-white text-[#0A2563] p-5 rounded-[24px] font-black text-[10px] uppercase tracking-[2px] active:scale-95 transition-all border-2 border-slate-100 shadow-sm"
                >
                    Cadastrar Nova Igreja
                </button>
                <div className="pt-2 flex justify-center items-center gap-1.5 opacity-20">
                    <div className="w-1 h-1 bg-[#0A2563] rounded-full"></div>
                    <div className="w-8 h-1 bg-[#0A2563] rounded-full"></div>
                    <div className="w-1 h-1 bg-[#0A2563] rounded-full"></div>
                </div>
            </div>
        </div>
    );
};
