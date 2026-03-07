export interface Voluntario {
    id: string;
    nome: string;
    telefone: string;
    funcao: string;
    ministerio: string;
    igreja_id: string;
    status: 'ativo' | 'pendente' | 'rejeitado';
    indisponibilidade?: string[];
    nivel?: 'admin' | 'lider' | 'voluntario';
    foto?: string;
    email?: string;
    whatsapp?: string;
    data_nascimento?: string;
}

export interface IgrejaConfig {
    igreja_id: string;
    nome_igreja: string;
    ministerios: string[];
    funcoes_ministerios: Record<string, string[]>;
    senhas_ministerios: Record<string, string>;
    lideres_ministerios: Record<string, { nome: string; telefone: string }>;
    senha_master: string;
    logo_url?: string;
    email_admin?: string;
    nome_pastor?: string;
    nome_admin_principal?: string;
    whatsapp_admin?: string;
    atualizado_em?: string;
}

export interface Escala {
    id: string;
    igreja_id: string;
    data: string;
    data_escala?: string; // Algumas tabelas usam data_escala
    ministerio: string;
    tipo: 'regular' | 'especial';
    evento: string;
    nome_evento?: string;
    detalhes?: {
        selecionados: string[];
        confirmados: string[];
        pedidosTroca: string[];
    };
    selecionados_ids?: string[];
    confirmados_ids?: string[];
    pedidos_troca_ids?: string[];
}

export interface Aviso {
    id: string;
    ministerio: string;
    texto: string;
    criado_em?: string;
    igreja_id?: string;
}
