import { ExternalLink, Shield, Info as InfoIcon, Heart } from 'lucide-react';
import { LOGO_PADRAO, CORES } from '../../constants/design';

interface InfoProps {
    onBack?: () => void;
}

export const Info = (_: InfoProps) => {
    return (
        <div className="min-h-screen bg-white animate-in slide-in-from-right duration-500 pb-20 pt-6">

            <main className="px-8 space-y-8 max-w-lg mx-auto">
                {/* Logo e tagline bem centralizados, sem espaço excessivo */}
                <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto">
                        <img src={LOGO_PADRAO} alt="Voluntary Logo" className="w-full h-full object-contain" />
                    </div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter leading-tight italic" style={{ color: CORES.azulPrincipal }}>
                        Organizando o <span style={{ color: CORES.laranja }}>propósito</span> de servir.
                    </h2>
                    <p className="text-sm font-bold text-slate-500 leading-relaxed px-4">
                        <span className="text-blue-600 font-black">Voluntary</span> é a plataforma que organiza, conecta e fortalece voluntários, transformando o servir em impacto real.
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="bg-slate-50 p-6 rounded-[35px] border border-slate-100/50">
                        <div className="flex items-center gap-3 mb-2 text-[#0A2563]">
                            <InfoIcon size={20} />
                            <h3 className="font-black uppercase tracking-tight text-base">O que somos</h3>
                        </div>
                        <p className="text-sm font-bold text-slate-600">Uma plataforma de organização de voluntariado.</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-[35px] border border-slate-100/50">
                        <div className="flex items-center gap-3 mb-2 text-[#0A2563]">
                            <Heart size={20} />
                            <h3 className="font-black uppercase tracking-tight text-base">O que fazemos</h3>
                        </div>
                        <p className="text-sm font-bold text-slate-600">Conectamos pessoas ao propósito de servir.</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-[35px] border border-slate-100/50">
                        <div className="flex items-center gap-3 mb-2 text-[#0A2563]">
                            <Shield size={20} />
                            <h3 className="font-black uppercase tracking-tight text-base">Por que existimos</h3>
                        </div>
                        <p className="text-sm font-bold text-slate-600">Porque servir é um chamado, mas organizar é necessário.</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <button className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-[25px] flex items-center justify-between group active:scale-95 transition-all">
                        <span className="font-black text-[11px] uppercase tracking-widest text-slate-500 group-hover:text-blue-600 transition-colors">Termos de Uso</span>
                        <ExternalLink size={18} className="text-slate-300" />
                    </button>
                    <button className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-[25px] flex items-center justify-between group active:scale-95 transition-all">
                        <span className="font-black text-[11px] uppercase tracking-widest text-slate-500 group-hover:text-blue-600 transition-colors">Política de Privacidade</span>
                        <ExternalLink size={18} className="text-slate-300" />
                    </button>
                </div>

                <div className="text-center pt-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">© 2026 — Dablo - Versão 2</p>
                </div>
            </main>
        </div>
    );
};
