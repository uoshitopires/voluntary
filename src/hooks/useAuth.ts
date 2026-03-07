import { useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth.service';

export const useAuth = () => {
    const [tela, setTela] = useState<string>(() => {
        const idIgreja = localStorage.getItem('igreja_id');
        const sessionUser = localStorage.getItem('user_session');
        if (idIgreja && sessionUser) return 'inicio';
        if (idIgreja) return 'login';
        return 'boas-vindas';
    });

    const [perfil, setPerfil] = useState<'admin' | 'lider' | 'voluntario' | null>(() => {
        const salvo = localStorage.getItem('user_nivel');
        return (salvo?.toLowerCase() as any) || null;
    });

    const [igrejaId, setIgrejaId] = useState<string | null>(localStorage.getItem('igreja_id'));
    const [usuarioLogado, setUsuarioLogado] = useState<any>(null);
    const [userNome, setUserNome] = useState(() => localStorage.getItem('user_nome') || 'Voluntário');
    const [userTelefone, setUserTelefone] = useState(() => localStorage.getItem('user_telefone') || '');
    const [userFoto, setUserFoto] = useState<string | null>(() => localStorage.getItem('user_foto'));
    const [loading, setLoading] = useState(false);
    const [jaConfirmouNestaSessao, setJaConfirmouNestaSessao] = useState(false);

    useEffect(() => {
        const loadSession = async () => {
            const session = await authService.getSession();
            if (session) {
                setUsuarioLogado(session);
            }
        };
        loadSession();
    }, []);

    const login = async (input: string, senha: string) => {
        setLoading(true);
        try {
            // Tenta login como admin primeiro (configurações)
            const inputLimpo = input.replace(/\D/g, '');
            const adminData = await authService.loginAdmin(inputLimpo, senha);

            if (adminData) {
                authService.saveSession(adminData, 'admin', adminData.igreja_id);
                setPerfil('admin');
                setIgrejaId(adminData.igreja_id);
                setUserNome(adminData.nome_admin_principal || 'Administrador');
                setUserTelefone(adminData.whatsapp_admin);
                setUsuarioLogado(adminData);
                setTela('inicio');
                return { success: true, nivel: 'admin', nome: adminData.nome_admin_principal };
            }

            // Tenta login como voluntário/líder
            const volData = await authService.login(input, senha);
            if (volData) {
                // Lógica de nível (se é líder ou voluntário será refinada no componente que usa o hook ou via config)
                // Por padrão, vamos usar o que vem do banco ou 'voluntario'
                const nivel = volData.nivel?.toLowerCase() || 'voluntario';
                authService.saveSession(volData, nivel, volData.igreja_id);

                setPerfil(nivel as any);
                setIgrejaId(volData.igreja_id);
                setUserNome(volData.nome);
                setUserTelefone(inputLimpo);
                setUsuarioLogado(volData);
                setTela('inicio');
                return { success: true, nivel, nome: volData.nome };
            }

            return { success: false, message: 'Celular ou Senha incorretos' };
        } catch (error) {
            console.error(error);
            return { success: false, message: 'Erro ao conectar ao servidor' };
        } finally {
            setLoading(false);
        }
    };

    const logout = useCallback(() => {
        authService.clearSession();
        setUsuarioLogado(null);
        setPerfil(null);
        setIgrejaId(null);
        setTela('login');
        window.location.reload(); // Para resetar todos os estados
    }, []);

    const uploadFoto = async (file: File) => {
        if (!usuarioLogado || !igrejaId) return;
        const userId = usuarioLogado.id || usuarioLogado.igreja_id;
        const tabela = perfil === 'admin' ? 'configuracoes' : 'voluntarios';

        const url = await authService.uploadFoto(userId, file, tabela);
        setUserFoto(url);
        localStorage.setItem('user_foto', url);
        return url;
    };

    return {
        tela,
        setTela,
        perfil,
        setPerfil,
        igrejaId,
        setIgrejaId,
        usuarioLogado,
        setUsuarioLogado,
        userNome,
        setUserNome,
        userTelefone,
        setUserTelefone,
        userFoto,
        setUserFoto,
        loading,
        setLoading,
        jaConfirmouNestaSessao,
        setJaConfirmouNestaSessao,
        login,
        logout,
        uploadFoto
    };
};
