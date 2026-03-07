import { Home, Lock, Cake, Info, UserCircle2 } from 'lucide-react';

interface NavigationProps {
    tela: string;
    perfil: string | null;
    userFoto: string | null;
    onSetTela: (v: string) => void;
    onSetMinisterioAtivo: (v: string) => void;
    onSetFiltroCargoAtivo: (v: string) => void;
}

export const Navigation = ({
    tela,
    perfil,
    userFoto,
    onSetTela,
    onSetMinisterioAtivo,
    onSetFiltroCargoAtivo,
}: NavigationProps) => {
    const isAdmin = perfil === 'admin';

    const isLiderAtivo = tela === 'acesso_lider' || tela === 'dashboard' || tela === 'config' || tela === 'lista_geral_membros' || tela === 'gestao_membros';

    // Componente de botão padrão com animação de destaque
    const NavBtn = ({
        label,
        active,
        onClick,
        icon,
        activeColor = 'blue',
    }: {
        label: string;
        active: boolean;
        onClick: () => void;
        icon: React.ReactNode;
        activeColor?: 'blue' | 'orange';
    }) => {
        const bgActive = activeColor === 'orange' ? 'bg-orange-100' : 'bg-blue-100';
        const textActive = activeColor === 'orange' ? 'text-orange-600' : 'text-blue-600';
        const labelActive = activeColor === 'orange' ? 'text-orange-700' : 'text-blue-600';

        return (
            <button
                onClick={onClick}
                className={`flex flex-col items-center justify-center gap-0.5 transition-all active:scale-90 ${active ? 'scale-110' : ''}`}
            >
                <div className={`p-2 rounded-xl transition-all ${active ? `${bgActive} ${textActive}` : 'bg-transparent text-slate-400'}`}>
                    {icon}
                </div>
                <span className={`text-[9px] font-black uppercase tracking-tighter transition-all ${active ? labelActive : 'text-slate-400'}`}>
                    {label}
                </span>
            </button>
        );
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 px-4 py-2 z-[100] flex justify-between items-center pb-safe bg-white border-t border-slate-100">

            <NavBtn
                label="Início"
                active={tela === 'inicio'}
                onClick={() => { onSetTela('inicio'); onSetMinisterioAtivo(''); onSetFiltroCargoAtivo(''); }}
                icon={<Home size={22} strokeWidth={2} />}
            />

            <NavBtn
                label={isAdmin ? 'Gestão' : 'Líder'}
                active={isLiderAtivo}
                onClick={() => onSetTela('acesso_lider')}
                icon={<Lock size={22} strokeWidth={2} />}
            />

            <NavBtn
                label="Aniversários"
                active={tela === 'aniversariantes'}
                onClick={() => onSetTela('aniversariantes')}
                icon={<Cake size={22} strokeWidth={2} />}
                activeColor="orange"
            />

            <NavBtn
                label="Info"
                active={tela === 'info'}
                onClick={() => onSetTela('info')}
                icon={<Info size={22} strokeWidth={2} />}
            />

            {/* Botão de perfil com foto */}
            <button
                onClick={() => onSetTela('perfil_usuario')}
                className={`flex flex-col items-center justify-center gap-0.5 transition-all active:scale-90 ${tela === 'perfil_usuario' ? 'scale-110' : ''}`}
            >
                <div className={`p-2 rounded-xl transition-all ${tela === 'perfil_usuario' ? 'bg-blue-100' : 'bg-transparent'}`}>
                    <div className={`w-6 h-6 rounded-full border-2 transition-all overflow-hidden bg-slate-100 flex items-center justify-center ${tela === 'perfil_usuario' ? 'border-blue-600' : 'border-slate-300'}`}>
                        {userFoto
                            ? <img src={userFoto} alt="Perfil" className="w-full h-full object-cover" />
                            : <UserCircle2 size={18} className={tela === 'perfil_usuario' ? 'text-blue-600' : 'text-slate-400'} />
                        }
                    </div>
                </div>
                <span className={`text-[9px] font-black uppercase tracking-tighter ${tela === 'perfil_usuario' ? 'text-blue-600' : 'text-slate-400'}`}>Você</span>
            </button>
        </div>
    );
};
