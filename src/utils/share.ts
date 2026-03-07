import type { Voluntario, Escala } from '../types';
import { formatarDataBR, obterDiaSemana } from './formatters';

export const compartilharEscala = async (
    ministerio: string,
    data: string,
    evento: string,
    selecionados: string[],
    voluntarios: Voluntario[],
    aviso?: string
) => {
    const diaSemana = obterDiaSemana(data);
    const dataFormatada = formatarDataBR(data);

    let texto = `*✨ ESCALA: ${ministerio.toUpperCase()} ✨*\n`;
    texto += `*📅 ${diaSemana.toUpperCase()}, ${dataFormatada}*\n`;
    if (evento) texto += `*🎯 EVENTO: ${evento.toUpperCase()}*\n`;
    texto += `\n*EQUIPE ESCALADA:*\n`;

    const escalados = voluntarios.filter(v => selecionados.includes(v.id));

    // Agrupa por função
    const porFuncao: Record<string, string[]> = {};
    escalados.forEach(v => {
        const f = v.funcao || 'VOLUNTÁRIO';
        if (!porFuncao[f]) porFuncao[f] = [];
        porFuncao[f].push(v.nome);
    });

    Object.entries(porFuncao).forEach(([funcao, nomes]) => {
        texto += `\n*${funcao.toUpperCase()}:*\n`;
        nomes.forEach(nome => {
            texto += `• ${nome}\n`;
        });
    });

    if (aviso) {
        texto += `\n*📢 AVISO:* ${aviso}\n`;
    }

    texto += `\n_Confirme sua presença no app!_ 🚀`;

    if (navigator.share) {
        try {
            await navigator.share({
                title: `Escala ${ministerio}`,
                text: texto,
            });
        } catch (err) {
            console.error('Erro ao compartilhar:', err);
        }
    } else {
        try {
            await navigator.clipboard.writeText(texto);
            return { copied: true };
        } catch (err) {
            console.error('Erro ao copiar:', err);
        }
    }
};
