import { CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';

interface ToastProps {
    msg: string;
    tipo: 'sucesso' | 'erro' | 'aviso';
    onClose: () => void;
}

export const Toast = ({ msg, tipo }: ToastProps) => {
    return (
        <div className="fixed top-6 left-0 right-0 flex justify-center z-[1000] pointer-events-none px-4">
            <div className={`px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 border-2 pointer-events-auto ${tipo === 'sucesso' ? 'bg-white border-green-500 text-green-600' :
                tipo === 'erro' ? 'bg-white border-red-500 text-red-600' :
                    'bg-white border-orange-500 text-orange-600'
                }`}>
                {tipo === 'sucesso' && <CheckCircle2 size={18} />}
                {tipo === 'erro' && <AlertCircle size={18} />}
                {tipo === 'aviso' && <AlertTriangle size={18} />}
                <span className="text-sm font-black uppercase tracking-wider">{msg}</span>
            </div>
        </div>
    );
};
