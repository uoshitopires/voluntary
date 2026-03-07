import React from 'react';
import { X, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';

interface ModalIndispProps {
    dates: string[];
    onClose: () => void;
    onSave: (dates: string[]) => void;
    corAtiva: string;
}

export const ModalIndisp = ({
    dates,
    onClose,
    onSave,
    corAtiva
}: ModalIndispProps) => {
    const [tempDates, setTempDates] = React.useState<string[]>(dates || []);
    const [mesAtual, setMesAtual] = React.useState(new Date());

    const toggleDate = (dateStr: string) => {
        setTempDates(prev => prev.includes(dateStr) ? prev.filter(d => d !== dateStr) : [...prev, dateStr]);
    };

    const renderCalendar = () => {
        const year = mesAtual.getFullYear();
        const month = mesAtual.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const calendarDays = [];
        for (let i = 0; i < firstDay; i++) calendarDays.push(null);
        for (let i = 1; i <= daysInMonth; i++) calendarDays.push(new Date(year, month, i));

        const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

        return (
            <div className="space-y-4">
                <div className="flex items-center justify-between px-2">
                    <button onClick={() => setMesAtual(new Date(year, month - 1))} className="p-2 text-slate-400 hover:text-blue-500"><ChevronLeft size={20} /></button>
                    <span className="font-black text-slate-800 uppercase text-base tracking-widest">{monthNames[month]} {year}</span>
                    <button onClick={() => setMesAtual(new Date(year, month + 1))} className="p-2 text-slate-400 hover:text-blue-500"><ChevronRight size={20} /></button>
                </div>
                <div className="grid grid-cols-7 gap-2">
                    {["D", "S", "T", "Q", "Q", "S", "S"].map(d => <div key={d} className="text-center text-[9px] font-black text-slate-300 py-2">{d}</div>)}
                    {calendarDays.map((day, idx) => {
                        if (!day) return <div key={`empty-${idx}`} />;
                        const dateStr = day.toISOString().split('T')[0];
                        const isSel = tempDates.includes(dateStr);
                        const isToday = new Date().toISOString().split('T')[0] === dateStr;
                        return (
                            <button
                                key={dateStr}
                                onClick={() => toggleDate(dateStr)}
                                className={`h-11 rounded-xl flex items-center justify-center font-bold text-base transition-with-all relative overflow-hidden ${isSel ? 'bg-red-500 text-white shadow-lg' : isToday ? 'border-2 border-slate-900 text-slate-900' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                            >
                                {day.getDate()}
                                {isSel && <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-white rounded-full" />}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-end md:items-center justify-center animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-lg rounded-t-[40px] md:rounded-[40px] p-8 shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-50">
                    <div>
                        <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Indisponibilidade</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Marque os dias que você NÃO pode servir</p>
                    </div>
                    <button onClick={onClose} className="p-3 bg-slate-50 text-slate-300 rounded-2xl hover:text-red-500 transition-colors"><X size={24} /></button>
                </div>

                {renderCalendar()}

                <button
                    onClick={() => onSave(tempDates)}
                    className="w-full mt-8 bg-slate-900 text-white p-5 rounded-[28px] font-black shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all uppercase text-base tracking-widest"
                >
                    <CheckCircle2 size={20} className="text-green-400" /> Atualizar Agenda
                </button>
            </div>
        </div>
    );
};
