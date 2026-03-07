import { Cake, Phone, Calendar } from 'lucide-react';
import type { Voluntario } from '../../types';

interface AniversariantesProps {
    voluntarios: Voluntario[];
    onBack?: () => void;
}

export const Aniversariantes = ({ voluntarios }: AniversariantesProps) => {
    const hoje = new Date();
    const mesAtual = hoje.getMonth() + 1;

    const aniversariantesDoMes = voluntarios.filter(v => {
        if (!v.data_nascimento) return false;
        const partes = v.data_nascimento.split('/');
        if (partes.length < 2) return false;
        const mes = parseInt(partes[1], 10);
        return mes === mesAtual;
    }).sort((a, b) => {
        const diaA = parseInt(a.data_nascimento!.split('/')[0], 10);
        const diaB = parseInt(b.data_nascimento!.split('/')[0], 10);
        return diaA - diaB;
    });

    const getSaudacaoMes = () => {
        const meses = [
            'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
        ];
        return meses[mesAtual - 1];
    };

    const handleParabens = (voluntario: Voluntario) => {
        const link = `https://api.whatsapp.com/send?phone=55${voluntario.telefone.replace(/\D/g, '')}&text=Parabéns, ${voluntario.nome.split(' ')[0]}! 🎂 Que Deus te abençoe muito neste seu aniversário!`;
        window.open(link, '_blank');
    };

    return (
        <div className="p-6 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-28">

            {/* Header: ícone à esquerda, texto à direita — cor laranja igual ao botão de navegação */}
            <div className="flex items-center gap-5 mb-8 mt-2">
                <div className="w-20 h-20 bg-orange-500 rounded-[28px] flex items-center justify-center text-white shadow-2xl shadow-orange-200 shrink-0">
                    <Cake size={36} strokeWidth={2} />
                </div>
                <div>
                    <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Aniversariantes</h1>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] mt-1">{getSaudacaoMes()}</p>
                </div>
            </div>

            {aniversariantesDoMes.length === 0 ? (
                <div className="bg-slate-50 rounded-[35px] p-12 text-center border-2 border-dashed border-slate-200">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 mx-auto mb-4 shadow-sm">
                        <Calendar size={32} />
                    </div>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Nenhum aniversariante neste mês</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {aniversariantesDoMes.map(v => {
                        const dia = v.data_nascimento!.split('/')[0];
                        const ehHoje = parseInt(dia, 10) === hoje.getDate();

                        return (
                            <div
                                key={v.id}
                                className={`bg-white p-5 rounded-[32px] border-2 transition-all flex items-center justify-between ${ehHoje ? 'border-orange-200 shadow-lg shadow-orange-100' : 'border-slate-50 shadow-sm'}`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-black ${ehHoje ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-blue-50 text-blue-600'}`}>
                                        <span className="text-lg leading-none">{dia}</span>
                                        <span className="text-[8px] uppercase tracking-tighter">DIA</span>
                                    </div>
                                    <div>
                                        <h3 className="font-black text-slate-800 text-sm uppercase flex items-center gap-2">
                                            {v.nome}
                                            {ehHoje && <Cake size={14} className="text-orange-500 animate-bounce" />}
                                        </h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{v.ministerio} • {v.funcao}</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleParabens(v)}
                                    className="w-10 h-10 bg-green-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-green-100 active:scale-90 transition-all"
                                >
                                    <Phone size={18} />
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}

            <div className="mt-10 bg-blue-600 p-8 rounded-[40px] text-white shadow-2xl shadow-blue-900/20 relative overflow-hidden">
                <Cake size={100} className="absolute -right-6 -bottom-6 opacity-10 rotate-12" />
                <h3 className="text-xl font-black mb-2 tracking-tight">Celebrar juntos!</h3>
                <p className="text-[10px] font-bold text-blue-200 leading-relaxed uppercase">
                    A comunhão fortalece o corpo. Não esqueça de enviar uma mensagem especial para quem está completando mais um ano de vida servindo ao Senhor!
                </p>
            </div>
        </div>
    );
};
