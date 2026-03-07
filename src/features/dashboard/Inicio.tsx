import { Sparkles, Megaphone, Bell, UserPlus, ShieldCheck, ChevronLeft, RefreshCw } from 'lucide-react';
import { obterCorMinisterio, obterIconeMinisterio } from '../../constants/design';

interface InicioProps {
    nomeIgreja: string;
    userNome: string;
    userFoto: string | null;
    usuarioLogado: any;
    avisos: any[];
    perfil: string | null;
    voluntarios: any[];
    categorias: string[];
    onSetModoGestao: (v: boolean) => void;
    onSetTela: (v: string) => void;
    onSetMinisterioAtivo: (v: string) => void;
    onSetPerfil: (v: any) => void;
}

export const Inicio = ({
    nomeIgreja,
    userNome,
    userFoto,
    usuarioLogado,
    avisos,
    perfil,
    voluntarios,
    categorias,
    onSetModoGestao,
    onSetTela,
    onSetMinisterioAtivo,
    onSetPerfil
}: InicioProps) => {
    const temPendentes = voluntarios.some(v => v.status === 'pendente');
    const isAdminOrLider = perfil === 'admin' || perfil === 'lider';
    const isAdmin = perfil === 'admin';

    return (
        <div className="p-6 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[calc(100vh-80px)] flex flex-col">
            <div className="bg-white p-6 rounded-[35px] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center gap-4 mb-6 mt-2">
                <div className="w-16 h-16 rounded-[22px] bg-blue-50 flex items-center justify-center text-blue-600 overflow-hidden shrink-0">
                    {userFoto ? (<img src={userFoto} alt="Perfil" className="w-full h-full object-cover" />) : (<Sparkles size={30} />)}
                </div>
                <div>
                    <h2 className="font-black text-slate-800 text-lg leading-tight mb-0.5">Olá, <span className="text-blue-600">{userNome.split(' ')[0]}!</span></h2>
                    <p className="text-[11px] text-slate-500 font-bold mb-2">Bem-vindo ao Voluntary.</p>
                    <div className="inline-block bg-orange-50 px-3 py-1.5 rounded-xl border border-orange-100/50">
                        <p className="text-[8px] font-black uppercase tracking-[0.1em] text-orange-600">
                            Você é membro da {nomeIgreja}
                        </p>
                    </div>
                </div>
            </div>

            {usuarioLogado?.ministerio && avisos.filter(a => a.ministerio === usuarioLogado.ministerio).map(aviso => (
                <div
                    key={aviso.id}
                    className="bg-orange-500 p-5 rounded-[32px] shadow-xl shadow-orange-200 border-4 border-white relative overflow-hidden group mb-4"
                >
                    <Megaphone size={80} className="absolute -right-4 -bottom-4 text-white/10 -rotate-12" />
                    <div className="relative z-10 space-y-2">
                        <div className="flex items-center gap-2 text-white/80">
                            <Bell size={14} className="animate-bounce" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Aviso Importante</span>
                        </div>
                        <p className="text-white font-bold text-base leading-relaxed">{aviso.texto}</p>
                    </div>
                </div>
            ))}

            {isAdminOrLider && temPendentes && (
                <div className="bg-orange-50 p-5 rounded-[30px] border border-orange-100 flex items-center justify-between mb-4 animate-pulse">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20"><UserPlus size={20} /></div>
                        <div><p className="text-[10px] font-black uppercase text-orange-600 tracking-wider">Solicitações</p><p className="text-base font-bold text-orange-950">Membros aguardando</p></div>
                    </div>
                    <button onClick={() => { onSetModoGestao(true); onSetTela('gestao_membros'); }} className="bg-orange-500 text-white text-[10px] font-black uppercase px-5 py-2.5 rounded-xl active:scale-95 transition-all">Ver</button>
                </div>
            )}

            {isAdmin && (
                <button onClick={() => { onSetModoGestao(true); onSetTela('lista_geral_membros'); }} className="w-full mb-4 bg-white border-2 border-slate-100 p-4 rounded-[25px] flex items-center justify-between active:scale-95 transition-all shadow-sm group hover:border-blue-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20"><ShieldCheck size={20} /></div>
                        <div className="flex flex-col items-start"><span className="text-[11px] font-black text-slate-800 uppercase tracking-tight">Painel do Líder</span><span className="text-[8px] font-bold text-blue-500 uppercase tracking-widest">Gerenciar Equipes</span></div>
                    </div>
                    <ChevronLeft size={18} className="text-slate-300 rotate-180" />
                </button>
            )}

            <div className="mt-4 pb-4 space-y-6">
                <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 ml-2 mb-3">Selecione o Ministério para ver a Escala</p>
                    <div className="grid grid-cols-2 gap-3">
                        {categorias && categorias.length > 0 ? (
                            categorias.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => {
                                        onSetMinisterioAtivo(cat);
                                        onSetPerfil('voluntario');
                                        onSetTela('dashboard');
                                    }}
                                    className="bg-white p-5 rounded-[30px] border-2 border-transparent hover:border-blue-500 transition-all shadow-sm flex flex-col items-center gap-3 active:scale-95 group"
                                >
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform" style={{ backgroundColor: obterCorMinisterio(cat) }}>
                                        {obterIconeMinisterio(cat, 24)}
                                    </div>
                                    <span className="text-[11px] font-black uppercase text-slate-700 tracking-wide text-center line-clamp-1">{cat}</span>
                                </button>
                            ))
                        ) : (
                            <div className="col-span-2 p-8 text-center bg-slate-100 rounded-[30px] border-2 border-dashed border-slate-300">
                                <p className="text-base font-bold text-slate-400">Nenhum ministério encontrado.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <button onClick={() => { if (window.confirm("Deseja trocar de igreja?")) { localStorage.clear(); window.location.reload(); } }} className="w-full py-4 flex items-center justify-center gap-2 text-slate-400 hover:text-red-500 transition-colors mt-auto">
                <RefreshCw size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">Trocar de Igreja</span>
            </button>
        </div>
    );
};
