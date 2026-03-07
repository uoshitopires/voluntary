import React from 'react';
import { ChevronLeft, Plus, CalendarOff, Users } from 'lucide-react';

interface DashboardHeaderProps {
    ministerioAtivo: string;
    corAtiva: string;
    perfil: 'admin' | 'lider' | 'voluntario' | null;
    onBack: () => void;
    onAddMember: () => void;
    onMarkAbsence: () => void;
}

export const DashboardHeader = ({
    ministerioAtivo,
    corAtiva,
    perfil,
    onBack,
    onAddMember,
    onMarkAbsence
}: DashboardHeaderProps) => {
    return (
        <header className="bg-white sticky top-0 z-50 py-4 px-6 border-b flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2 cursor-pointer" onClick={onBack}>
                <button style={{ backgroundColor: `${corAtiva}15`, color: corAtiva }} className="p-2 -ml-2 rounded-full">
                    <ChevronLeft size={20} />
                </button>
                <div>
                    <p style={{ color: corAtiva }} className="text-base font-bold uppercase">{ministerioAtivo}</p>
                </div>
            </div>

            <div className="flex gap-2">
                {(perfil === 'lider' || perfil === 'admin') && (
                    <button
                        style={{ backgroundColor: corAtiva }}
                        className="p-2.5 text-white rounded-xl shadow-lg"
                        onClick={onAddMember}
                    >
                        <Plus size={20} />
                    </button>
                )}

                {perfil === 'voluntario' && (
                    <button
                        onClick={onMarkAbsence}
                        className="p-2.5 bg-red-50 text-red-600 rounded-xl border border-red-100"
                    >
                        <CalendarOff size={20} />
                    </button>
                )}
            </div>
        </header>
    );
};
