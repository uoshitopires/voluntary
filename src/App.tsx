import { useState, useEffect, useMemo, useCallback } from 'react';
import { useAuth } from './hooks/useAuth';
import { useVolunteers } from './hooks/useVolunteers';
import { useChurchData } from './hooks/useChurchData';
import { authService } from './services/auth.service';
import { useScaleManagement } from './hooks/useScaleManagement';
import { obterCorMinisterio } from './constants/design';
import { compartilharEscala } from './utils/share';
import { volunteerService } from './services/volunteer.service';

// Features
import { BoasVindas } from './features/auth/BoasVindas';
import { Login } from './features/auth/Login';
import { CadastroVoluntario } from './features/auth/CadastroVoluntario';
import { Inicio } from './features/dashboard/Inicio';
import { PerfilUsuario } from './features/dashboard/PerfilUsuario';
import { Aniversariantes } from './features/dashboard/Aniversariantes';
import { Dashboard } from './features/dashboard/Dashboard';
import { GestaoMembros } from './features/management/GestaoMembros';
import { ListaGeralMembros } from './features/management/ListaGeralMembros';
import { Config } from './features/management/Config';
import { AcessoLider } from './features/management/AcessoLider';
import { Info } from './features/dashboard/Info';

// Components
import { DashboardHeader } from './components/layout/DashboardHeader';
import { Navigation } from './components/layout/Navigation';
import { Toast } from './components/common/Toast';
import { ModalEditor } from './components/common/ModalEditor';
import { ModalIndisp } from './components/common/ModalIndisp';
import { ModalTrocaLider } from './components/common/ModalTrocaLider';

const App = () => {
  // Hooks de Estado Global
  const auth = useAuth();
  const church = useChurchData(auth.igrejaId || null);
  const volunteers = useVolunteers(auth.igrejaId || null);

  // Estados Locais de UI
  const [ministerioAtivo, setMinisterioAtivo] = useState('');
  const [busca, setBusca] = useState('');
  const [filtroCargoAtivo, setFiltroCargoAtivo] = useState('');
  const [senhaLoginTemp, setSenhaLoginTemp] = useState('');

  // Modais
  const [modalEditor, setModalEditor] = useState<{ open: boolean, data: any }>({ open: false, data: null });
  const [modalIndisp, setModalIndisp] = useState(false);
  const [modalTrocaLider, setModalTrocaLider] = useState<{ open: boolean, data: any }>({ open: false, data: null });

  // Toasts
  const [toast, setToast] = useState<{ msg: string, tipo: 'sucesso' | 'erro' | 'aviso' } | null>(null);

  // Hook de Escala (Dependente do ministério ativo)
  const scale = useScaleManagement(auth.igrejaId, ministerioAtivo);

  const showToast = useCallback((msg: string, tipo: 'sucesso' | 'erro' | 'aviso' = 'sucesso') => {
    setToast({ msg, tipo });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Inicialização de dados
  useEffect(() => {
    if (auth.igrejaId) {
      volunteers.fetchVolunteers();
    }
  }, [auth.igrejaId, volunteers.fetchVolunteers]);

  // Lógica de Cores
  const corAtiva = useMemo(() => obterCorMinisterio(ministerioAtivo), [ministerioAtivo]);

  // Handlers
  const handleLogin = async (tel: string, senha: string) => {
    const res = await auth.login(tel, senha);
    if (!res.success) showToast(res.message || 'Erro ao fazer login', 'erro');
  };

  const handleSaveVolunteer = async (dados: any) => {
    const res = await volunteers.saveVolunteer(dados, modalEditor.data?.id);
    if (res.success) {
      showToast(res.message);
      setModalEditor({ open: false, data: null });
    } else {
      showToast(res.message, 'erro');
    }
  };

  const handleUploadFoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      showToast('Enviando foto...', 'aviso');
      const url = await auth.uploadFoto(file);
      if (url) showToast('Foto atualizada com sucesso!');
    } catch (error: any) {
      console.error(error);
      const msg = error.message || 'Erro desconhecido';
      showToast(`Erro: ${msg}`, 'erro');
    }
  };

  const handleUploadLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !auth.igrejaId) return;

    try {
      showToast('Enviando logo...', 'aviso');
      const url = await authService.uploadFoto(auth.igrejaId, file, 'configuracoes');
      church.setIgrejaLogo(url);
      showToast('Logo atualizada! Lembre-se de salvar as configurações.', 'aviso');
    } catch (error) {
      console.error(error);
      showToast('Erro ao enviar logo', 'erro');
    }
  };

  const handlePublicarEscala = async () => {
    const aviso = scale.avisos.find(a => a.ministerio === ministerioAtivo)?.texto || '';
    const res = await scale.publicarTudo(volunteers.voluntarios, aviso);
    if (res.success) showToast(res.message);
    else showToast(res.message, 'erro');
  };

  const handleCompartilhar = async () => {
    const aviso = scale.avisos.find(a => a.ministerio === ministerioAtivo)?.texto || '';
    const res = await compartilharEscala(
      ministerioAtivo,
      scale.dataEscala,
      scale.nomeEvento,
      scale.selecionados,
      volunteers.voluntarios,
      aviso
    );
    if (res?.copied) showToast('Escala copiada para o clipboard!');
  };

  // Filtragem da Lista
  const listaExibida = useMemo(() => {
    let list = volunteers.voluntarios.filter(v => v.ministerio === ministerioAtivo || !ministerioAtivo);

    if (filtroCargoAtivo) {
      list = list.filter(v => v.funcao === filtroCargoAtivo);
    }

    if (busca) {
      list = list.filter(v => v.nome.toLowerCase().includes(busca.toLowerCase()));
    }

    return list;
  }, [volunteers.voluntarios, ministerioAtivo, filtroCargoAtivo, busca]);

  // Renderização Condicional
  const renderScreen = () => {
    switch (auth.tela) {
      case 'boas-vindas':
        return <BoasVindas onAcessar={() => auth.setTela('login')} onCadastrarIgreja={() => auth.setTela('cadastro_igreja')} />;

      case 'login':
        return <Login
          onBack={() => auth.setTela('boas-vindas')}
          onLogin={handleLogin}
          onGoToCadastro={() => auth.setTela('cadastro')}
          onGoToCadastroIgreja={() => auth.setTela('cadastro_igreja')}
          loading={auth.loading}
          telefoneLogin={auth.userTelefone}
          setTelefoneLogin={auth.setUserTelefone}
          senhaLogin={senhaLoginTemp}
          setSenhaLogin={setSenhaLoginTemp}
        />;

      case 'cadastro':
        return <CadastroVoluntario
          onBack={() => auth.setTela('login')}
          ministeriosDisponiveis={church.categorias}
          onCadastro={(d) => volunteers.saveVolunteer(d).then(r => r.success && auth.setTela('login'))}
          onGoToCadastroIgreja={() => auth.setTela('cadastro_igreja')}
          loading={volunteers.loading}
          idIgrejaVinculo={auth.igrejaId || ''}
          setIdIgrejaVinculo={auth.setIgrejaId}
        />;

      case 'inicio':
        return <Inicio
          nomeIgreja={church.nomeIgreja}
          userNome={auth.userNome}
          userFoto={auth.userFoto}
          usuarioLogado={auth.usuarioLogado}
          avisos={scale.avisos}
          perfil={auth.perfil}
          voluntarios={volunteers.voluntarios}
          categorias={church.categorias}
          onSetModoGestao={() => { }} // Dummy ou remover do componente se possível
          onSetTela={auth.setTela}
          onSetMinisterioAtivo={setMinisterioAtivo}
          onSetPerfil={auth.setPerfil}
        />;

      case 'dashboard':
        return <Dashboard
          perfil={auth.perfil}
          ministerioAtivo={ministerioAtivo}
          corAtiva={corAtiva}
          busca={busca}
          setBusca={setBusca}
          dataEscala={scale.dataEscala}
          setDataEscala={scale.setDataEscala}
          avisoInput={scale.avisos.find(a => a.ministerio === ministerioAtivo)?.texto || ''}
          setAvisoInput={(v) => scale.setAvisos(prev => prev.map(a => a.ministerio === ministerioAtivo ? { ...a, texto: v } : a))}
          loading={scale.loading}
          onSalvarAviso={() => scale.saveAviso({ texto: scale.avisos.find(a => a.ministerio === ministerioAtivo)?.texto || '', ministerio: ministerioAtivo, igreja_id: auth.igrejaId! }).then(() => showToast('Aviso Salvo!'))}
          escalaTipo={scale.escalaTipo}
          setEscalaTipo={scale.setEscalaTipo}
          nomeEvento={scale.nomeEvento}
          setNomeEvento={scale.setNomeEvento}
          funcoesDisponiveis={church.funcoesPorMinisterio[ministerioAtivo] || []}
          filtroCargoAtivo={filtroCargoAtivo}
          setFiltroCargoAtivo={setFiltroCargoAtivo}
          onLimparEscala={() => scale.setSelecionados([])}
          // @ts-ignore
          datasComEscala={scale.datasComEscala}
          listaExibida={listaExibida}
          usuarioLogado={auth.usuarioLogado}
          selecionados={scale.selecionados}
          confirmados={scale.confirmados}
          pedidosTroca={scale.pedidosTroca}
          idsEscaladosEmOutros={[]}
          temAlteracoesPendentes={scale.temAlteracoesPendentes}
          onPublicarTudo={handlePublicarEscala}
          onCompartilhar={handleCompartilhar}
          onExchangeLeader={(v) => setModalTrocaLider({ open: true, data: v })}
          onSetSelecionados={scale.setSelecionados}
          onConfirmacaoVoluntario={(id) => scale.handleConfirmacao(id, scale.confirmados.includes(id))}
          onSolicitarTroca={(id) => scale.setPedidosTroca(prev => [...prev, id])}
          onEdit={(v) => setModalEditor({ open: true, data: v })}
          showToast={showToast}
        />;

      case 'perfil_usuario':
        return <PerfilUsuario
          userNome={auth.userNome}
          nomeIgreja={church.nomeIgreja}
          userFoto={auth.userFoto}
          userTelefone={auth.userTelefone}
          ministerioAtivo={ministerioAtivo}
          perfil={auth.perfil}
          onLogout={auth.logout}
          onUploadFoto={handleUploadFoto}
          onSetTela={auth.setTela}
        />;

      case 'aniversariantes':
        return <Aniversariantes
          voluntarios={volunteers.voluntarios}
          onBack={() => auth.setTela('inicio')}
        />;

      case 'gestao_membros':
        return <GestaoMembros
          ministerioAtivo={ministerioAtivo}
          corAtiva={corAtiva}
          voluntarios={volunteers.voluntarios.filter(v => v.ministerio === ministerioAtivo)}
          onAprovar={(v) => volunteers.saveVolunteer({ ...v, status: 'ativo' }, v.id)}
          onRejeitar={volunteers.removeVolunteer}
          onEdit={(v) => setModalEditor({ open: true, data: v })}
        />;

      case 'lista_geral_membros':
        return <ListaGeralMembros
          voluntarios={volunteers.voluntarios}
          busca={busca}
          setBusca={setBusca}
          onEdit={(v) => setModalEditor({ open: true, data: v })}
          onDelete={volunteers.removeVolunteer}
          onBack={() => auth.setTela('inicio')}
        />;

      case 'config':
        return <Config
          nomeIgreja={church.nomeIgreja}
          setNomeIgreja={church.setNomeIgreja}
          igrejaLogo={church.igrejaLogo}
          onUploadLogo={handleUploadLogo}
          categorias={church.categorias}
          funcoesPorMinisterio={church.funcoesPorMinisterio}
          senhasMinisterios={church.senhasMinisterios}
          setCategorias={church.setCategorias}
          setFuncoesPorMinisterio={church.setFuncoesPorMinisterio}
          setSenhasMinisterios={church.setSenhasMinisterios}
          lideresPorMinisterio={church.lideresPorMinisterio}
          setLideresPorMinisterio={church.setLideresPorMinisterio}
          onSaveConfig={() => church.saveConfig({
            nome_igreja: church.nomeIgreja,
            ministerios: church.categorias,
            funcoes_ministerios: church.funcoesPorMinisterio,
            senhas_ministerios: church.senhasMinisterios,
            lideres_ministerios: church.lideresPorMinisterio,
            senha_master: church.senhaMaster,
            logo_url: church.igrejaLogo || undefined
          })}
          onAutoSave={(dados) => church.saveConfig({
            nome_igreja: church.nomeIgreja,
            ministerios: dados.ministerios,
            funcoes_ministerios: dados.funcoes_ministerios,
            senhas_ministerios: dados.senhas_ministerios,
            lideres_ministerios: dados.lideres_ministerios,
            senha_master: church.senhaMaster,
            logo_url: church.igrejaLogo || undefined
          })}
          loading={church.loading}
          onSetTela={auth.setTela}
        />;

      case 'acesso_lider':
        return <AcessoLider
          ministeriosParaLider={church.categorias}
          lideresPorMinisterio={church.lideresPorMinisterio}
          userTelefone={auth.userTelefone}
          onAcessar={(m, s, bypass) => {
            if (bypass || s === church.senhasMinisterios[m] || s === church.senhaMaster) {
              setMinisterioAtivo(m);
              auth.setPerfil(s === church.senhaMaster ? 'admin' : 'lider');
              auth.setTela('dashboard');
            } else {
              showToast('Senha incorreta', 'erro');
            }
          }}
          onBack={() => auth.setTela('inicio')}
        />;

      case 'info':
        return <Info onBack={() => auth.setTela('inicio')} />;

      default:
        return <BoasVindas onAcessar={() => auth.setTela('login')} onCadastrarIgreja={() => auth.setTela('cadastro_igreja')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-['Outfit',sans-serif]">
      {auth.tela === 'dashboard' && (
        <DashboardHeader
          ministerioAtivo={ministerioAtivo}
          corAtiva={corAtiva}
          perfil={auth.perfil}
          onBack={() => auth.setTela('inicio')}
          onAddMember={() => setModalEditor({ open: true, data: { ministerio: ministerioAtivo, status: 'ativo' } })}
          onMarkAbsence={() => setModalIndisp(true)}
        />
      )}

      {renderScreen()}

      {['inicio', 'dashboard', 'perfil_usuario', 'gestao_membros', 'lista_geral_membros', 'config', 'info', 'aniversariantes', 'acesso_lider'].includes(auth.tela) && (
        <Navigation
          tela={auth.tela}
          perfil={auth.perfil}
          userFoto={auth.userFoto}
          onSetTela={auth.setTela}
          onSetMinisterioAtivo={setMinisterioAtivo}
          onSetFiltroCargoAtivo={setFiltroCargoAtivo}
        />
      )}

      {toast && <Toast msg={toast.msg} tipo={toast.tipo} onClose={() => setToast(null)} />}

      {modalEditor.open && (
        <ModalEditor
          voluntario={modalEditor.data}
          onClose={() => setModalEditor({ open: false, data: null })}
          onSave={handleSaveVolunteer}
          onDelete={volunteers.removeVolunteer}
          categorias={church.categorias}
          funcoesPorMinisterio={church.funcoesPorMinisterio}
        />
      )}

      {modalIndisp && (
        <ModalIndisp
          dates={auth.usuarioLogado?.indisponibilidade || []}
          onClose={() => setModalIndisp(false)}
          onSave={(dates) => volunteerService.setIndisponibilidade(auth.usuarioLogado.id, dates).then(() => { showToast('Agenda atualizada!'); setModalIndisp(false); })}
          corAtiva={corAtiva}
        />
      )}



      {modalTrocaLider.open && (
        <ModalTrocaLider
          voluntario={modalTrocaLider.data}
          onClose={() => setModalTrocaLider({ open: false, data: null })}
          onApprove={() => { }}
          onReject={() => { }}
          outrosVoluntariosDisponiveis={[]}
        />
      )}
    </div>
  );
};

export default App;