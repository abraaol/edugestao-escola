const STORAGE_KEY = 'edugestao_peniel_2027_v4_4_2';
const HORARIOS_TIMELINE = ['07:30', '08:30', '09:30', '10:30', '11:30', '13:00', '14:00', '15:00', '16:00', '17:00'];
const MESES_ANO = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const ROLE_CONFIGS = {
  gestao: {
    label: 'Gestão / Direção',
    badge: 'Acesso Total',
    desc: 'Administração completa: matrículas, financeiro, baixa, pedagogia, portaria e configurações.',
    tabs: ['dashboard', 'secretaria', 'pedagogico', 'financeiro', 'portaria', 'comunicacao', 'configuracoes'],
    canViewFinance: true,
    canEditFinance: true,
    canBaixaFinanceiro: true,
    canViewPedagogico: true,
    canEditPedagogico: true,
    canManageSecretaria: true,
    canEditComunicacao: true,
    canManageSettings: true,
    canEditTimeline: true
  },
  socio_fin_ped: {
    label: 'Sócio • Financeiro & Pedagogia',
    badge: 'Edição + Baixa',
    desc: 'Sócio executivo com edição e baixa no Financeiro e edição total no Pedagógico.',
    tabs: ['dashboard', 'pedagogico', 'financeiro', 'secretaria', 'portaria', 'comunicacao'],
    canViewFinance: true,
    canEditFinance: true,
    canBaixaFinanceiro: true,
    canViewPedagogico: true,
    canEditPedagogico: true,
    canManageSecretaria: false,
    canEditComunicacao: true,
    canManageSettings: false,
    canEditTimeline: true
  },
  socio_financeiro: {
    label: 'Sócio • Financeiro',
    badge: 'Fin. + Edição & Baixa',
    desc: 'Sócio focado no financeiro: edita valores, dá baixa em parcelas e consulta alunos.',
    tabs: ['dashboard', 'financeiro', 'secretaria', 'comunicacao'],
    canViewFinance: true,
    canEditFinance: true,
    canBaixaFinanceiro: true,
    canViewPedagogico: false,
    canEditPedagogico: false,
    canManageSecretaria: false,
    canEditComunicacao: false,
    canManageSettings: false,
    canEditTimeline: false
  },
  socio_pedagogico: {
    label: 'Sócio • Pedagogia',
    badge: 'Ped. + Edição',
    desc: 'Sócio focado na pedagogia: lança notas, frequência, pareceres e acompanha turmas.',
    tabs: ['dashboard', 'pedagogico', 'secretaria', 'comunicacao'],
    canViewFinance: false,
    canEditFinance: false,
    canBaixaFinanceiro: false,
    canViewPedagogico: true,
    canEditPedagogico: true,
    canManageSecretaria: false,
    canEditComunicacao: true,
    canManageSettings: false,
    canEditTimeline: true
  },
  secretaria: {
    label: 'Secretaria',
    badge: 'Matrículas & Docs',
    desc: 'Gerencia alunos, prontuários, turmas, comunicados e emite contratos 2027.',
    tabs: ['dashboard', 'secretaria', 'pedagogico', 'financeiro', 'portaria', 'comunicacao'],
    canViewFinance: true,
    canEditFinance: false,
    canBaixaFinanceiro: false,
    canViewPedagogico: true,
    canEditPedagogico: false,
    canManageSecretaria: true,
    canEditComunicacao: true,
    canManageSettings: false,
    canEditTimeline: false
  },
  professor: {
    label: 'Professor',
    badge: 'Sala de Aula',
    desc: 'Registra chamada, conteúdo, notas e pareceres das turmas.',
    tabs: ['dashboard', 'pedagogico', 'comunicacao'],
    canViewFinance: false,
    canEditFinance: false,
    canBaixaFinanceiro: false,
    canViewPedagogico: true,
    canEditPedagogico: true,
    canManageSecretaria: false,
    canEditComunicacao: false,
    canManageSettings: false,
    canEditTimeline: false
  },
  portaria: {
    label: 'Portaria',
    badge: 'Acesso & Retirada',
    desc: 'Registra entradas, saídas, atrasos, consulta turmas, timeline diária e avisos.',
    tabs: ['dashboard', 'portaria', 'secretaria', 'comunicacao'],
    canViewFinance: false,
    canEditFinance: false,
    canBaixaFinanceiro: false,
    canViewPedagogico: false,
    canEditPedagogico: false,
    canManageSecretaria: false,
    canEditComunicacao: false,
    canManageSettings: false,
    canEditTimeline: false
  },
  pais: {
    label: 'Pais / Responsáveis',
    badge: 'Portal da Família',
    desc: 'Acesso exclusivo ao filho: entrada/saída, notas, relatório, parcelas, dispensa, documentos e assinatura digital.',
    tabs: ['dashboard', 'comunicacao'],
    canViewFinance: false,
    canEditFinance: false,
    canBaixaFinanceiro: false,
    canViewPedagogico: true,
    canEditPedagogico: false,
    canManageSecretaria: false,
    canEditComunicacao: false,
    canManageSettings: false,
    canEditTimeline: false
  }
};

const MATRICULA_STATUS_MAP = {
  'Ativo': { badge: 'bg-emerald-100 text-emerald-800 border-emerald-300', dot: 'bg-emerald-500' },
  'Trancado': { badge: 'bg-amber-100 text-amber-800 border-amber-300', dot: 'bg-amber-500' },
  'Transferido': { badge: 'bg-indigo-100 text-indigo-800 border-indigo-300', dot: 'bg-indigo-500' }
};

const FINANCEIRO_STATUS_MAP = {
  'Pago': { badge: 'bg-emerald-100 text-emerald-800 border-emerald-300', dot: 'bg-emerald-500' },
  'Pendente': { badge: 'bg-amber-100 text-amber-800 border-amber-300', dot: 'bg-amber-500' },
  'Atrasado': { badge: 'bg-rose-100 text-rose-800 border-rose-300', dot: 'bg-rose-600' }
};

const OCORRENCIA_TIMELINE_MAP = {
  ocorrencia: { cardClass: 'bg-rose-50 border-rose-500 ring-2 ring-rose-500/20 text-slate-900 shadow-sm', badgeClass: 'bg-rose-600 text-white' },
  andamento:  { cardClass: 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/25 text-slate-900 shadow-md', badgeClass: 'bg-emerald-600 text-white animate-pulse' },
  proxima:    { cardClass: 'bg-amber-50 border-amber-400 text-slate-900 shadow-xs', badgeClass: 'bg-amber-600 text-white' },
  agendada:   { cardClass: 'bg-indigo-50/85 border-indigo-300 text-slate-900', badgeClass: 'bg-indigo-600 text-white' },
  concluida:  { cardClass: 'bg-slate-100/95 border-slate-300 text-slate-600 opacity-90', badgeClass: 'bg-slate-600 text-white' }
};

const DEFAULT_STATE = {
  sessao: {
    autenticado: false,
    usuario: 'gestao@peniel.edu.br',
    perfil: 'gestao'
  },
  usuarios: [
    {
      id: 'USR-001',
      nome: 'Gestão Geral Peniel',
      login: 'gestao@peniel.edu.br',
      cpf: '000.000.000-00',
      senha: '123',
      perfil: 'gestao',
      ativo: true
    },
    {
      id: 'USR-002',
      nome: 'Prof. Mariana Silva',
      login: 'professor@peniel.edu.br',
      cpf: '111.111.111-11',
      senha: '123',
      perfil: 'professor',
      turmasAtribuidas: ['1º Ano Fund. I', '5º Ano Fund. I'],
      disciplinasAtribuidas: ['Matemática', 'Português'],
      ativo: true
    },
    {
      id: 'USR-003',
      nome: 'Portaria Peniel',
      login: 'portaria@peniel.edu.br',
      cpf: '222.222.222-22',
      senha: '123',
      perfil: 'portaria',
      ativo: true
    },
    {
      id: 'USR-004',
      nome: 'Mariana Souza Silva (Resp. Lucas)',
      login: 'pais@peniel.edu.br',
      cpf: '333.333.333-33',
      senha: '123',
      perfil: 'pais',
      alunosVinculadosIds: ['A-101'],
      ativo: true
    }
  ],
  escola: {
    razaoSocial: 'Centro Educacional Souza Santos',
    nomeFantasia: 'Peniel Escola Cristã',
    cnpj: '63.809.686/0001-86',
    endereco: 'Rua José Sales, 584 - Santa Cruz, Rio de Janeiro/RJ',
    anoLetivo: '2027',
    horarioFuncionamento: '07:30 às 17:30',
    diaVencimento: 10,
    mediaAprovacao: 6.0,
    metaFrequencia: 75,
    mensalidadePadrao: 560.00,
    anuidadePadrao: 6720.00,
    mensalidadeSemi: 780.00,
    anuidadeSemi: 9360.00,
    encargos: 'Multa de 2%, correção pelo IPCA e juros moratórios de 1% ao mês pro rata die',
    lgpdNome: 'Coordenação Jurídica / LGPD',
    lgpdEmail: 'lgpd@penielescolacrista.com.br'
  },
  turmas: [
    { id: 'T-MAT', nome: 'Maternal', segmento: 'Educação Infantil', turno: 'Manhã', professor: 'Prof.ª Beatriz Lima', capacidade: 18 },
    { id: 'T-PRE2', nome: 'Pré II', segmento: 'Educação Infantil', turno: 'Manhã', professor: 'Prof.ª Carla Mendes', capacidade: 20 },
    { id: 'T-1ANO', nome: '1º Ano Fund. I', segmento: 'Ensino Fundamental I', turno: 'Manhã', professor: 'Prof.ª Ana Paula', capacidade: 25 },
    { id: 'T-3ANO', nome: '3º Ano Fund. I', segmento: 'Ensino Fundamental I', turno: 'Tarde', professor: 'Prof. Marcos Ribeiro', capacidade: 25 },
    { id: 'T-5ANO', nome: '5º Ano Fund. I', segmento: 'Ensino Fundamental I', turno: 'Manhã', professor: 'Prof.ª Helena Costa', capacidade: 28 }
  ],
  alunos: [
    {
      id: 'A-101', matricula: '2027-001', nome: 'Lucas Gabriel Souza', nascimento: '2019-04-12',
      turma: '1º Ano Fund. I', turno: 'Manhã', status: 'Ativo', mensalidade: 560.00, descontoMensal: 0,
      vencimento: '10/04/2027', dataPagamento: '2027-04-06', obsFinanceira: 'Parcela 04/2027 quitada.',
      statusFinanceiro: 'Pago',
      parcelasAnuais: ['Pago', 'Pago', 'Pago', 'Pago', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente'],
      frequenciaPercent: 96.5, saude: 'Sem restrições alimentares.', obs: 'Autorizados a buscar: Contratante 1 e avó materna.',
      contratante1: { nome: 'Mariana Souza Silva', cpf: '123.456.789-01', telefone: '(21) 98765-4321', nacionalidade: 'Brasileira', profissao: 'Enfermeira', endereco: 'Rua Felipe Cardoso, 410 - Santa Cruz, Rio de Janeiro - RJ, CEP 23510-000' },
      contratante2: { nome: 'Rafael Silva', cpf: '987.654.321-09', telefone: '(21) 98111-2233' },
      notas: {
        'Matemática': { av1: 8.5, av2: 9.0, trab: 8.0, rec: 0 },
        'Português': { av1: 8.0, av2: 8.5, trab: 9.0, rec: 0 },
        'Ciências': { av1: 9.0, av2: 8.5, trab: 8.5, rec: 0 },
        'História': { av1: 7.5, av2: 8.0, trab: 8.5, rec: 0 },
        'Geografia': { av1: 8.0, av2: 7.5, trab: 8.0, rec: 0 }
      },
      parecer: 'Aluno participativo, demonstra ótima evolução na leitura e raciocínio lógico matemático.',
      comunicadosPessoais: [{ data: '10/03/2027', titulo: 'Entrega de caderno de caligrafia', texto: 'Solicitamos revisão do caderno de caligrafia no fim de semana.' }],
      solicitacoes: [{ data: '05/03/2027', assunto: 'Declaração de Escolaridade', status: 'Concluída' }]
    },
    {
      id: 'A-102', matricula: '2027-002', nome: 'Sofia Vitória Almeida', nascimento: '2017-08-22',
      turma: '3º Ano Fund. I', turno: 'Semi-Integral (07h30 às 17h30)', status: 'Ativo', mensalidade: 780.00, descontoMensal: 0,
      vencimento: '10/04/2027', dataPagamento: '', obsFinanceira: 'Plano Semi-Integral com almoço.',
      statusFinanceiro: 'Pendente',
      parcelasAnuais: ['Pago', 'Pago', 'Pago', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente'],
      frequenciaPercent: 92.0, saude: 'Intolerância leve a lactose.', obs: 'Horário semi-integral com almoço.',
      contratante1: { nome: 'Patrícia Almeida', cpf: '234.567.890-12', telefone: '(21) 97654-3210', nacionalidade: 'Brasileira', profissao: 'Analista Administrativa', endereco: 'Av. Padre Guilherme Decaminada, 900 - Santa Cruz, Rio de Janeiro - RJ, CEP 23575-000' },
      contratante2: { nome: '', cpf: '', telefone: '' },
      notas: {
        'Matemática': { av1: 6.5, av2: 7.0, trab: 7.5, rec: 0 },
        'Português': { av1: 7.5, av2: 8.0, trab: 8.0, rec: 0 },
        'Ciências': { av1: 7.0, av2: 6.5, trab: 7.0, rec: 0 },
        'História': { av1: 6.0, av2: 6.5, trab: 7.0, rec: 0 },
        'Geografia': { av1: 7.0, av2: 7.0, trab: 7.5, rec: 0 }
      },
      parecer: 'Aluna dedicada, boa expressão escrita e excelente convívio com os colegas.',
      comunicadosPessoais: [],
      solicitacoes: [{ data: '12/03/2027', assunto: 'Atualização de restrição alimentar', status: 'Em análise' }]
    },
    {
      id: 'A-103', matricula: '2027-003', nome: 'Miguel Ângelo Oliveira', nascimento: '2015-02-10',
      turma: '5º Ano Fund. I', turno: 'Manhã', status: 'Ativo', mensalidade: 560.00, descontoMensal: 0,
      vencimento: '10/03/2027', dataPagamento: '', obsFinanceira: 'Em negociação com a secretaria financeira.',
      statusFinanceiro: 'Atrasado',
      parcelasAnuais: ['Pago', 'Pago', 'Atrasado', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente'],
      frequenciaPercent: 84.0, saude: 'Sem alergias conhecidas.', obs: 'Acompanhamento de reforço em matemática.',
      contratante1: { nome: 'Cláudia Oliveira', cpf: '345.678.901-23', telefone: '(21) 96543-2109', nacionalidade: 'Brasileira', profissao: 'Comerciante', endereco: 'Rua do Prado, 155 - Santa Cruz, Rio de Janeiro - RJ, CEP 23555-000' },
      contratante2: { nome: '', cpf: '', telefone: '' },
      notas: {
        'Matemática': { av1: 4.5, av2: 5.0, trab: 5.5, rec: 6.5 },
        'Português': { av1: 6.5, av2: 6.0, trab: 7.0, rec: 0 },
        'Ciências': { av1: 6.0, av2: 6.5, trab: 6.0, rec: 0 },
        'História': { av1: 5.5, av2: 6.0, trab: 6.5, rec: 0 },
        'Geografia': { av1: 6.0, av2: 5.5, trab: 6.5, rec: 0 }
      },
      parecer: 'Demonstra interesse nas aulas práticas; necessita reforçar frações e interpretação de texto.',
      comunicadosPessoais: [{ data: '08/03/2027', titulo: 'Convite para plantão pedagógico', texto: 'Agendado atendimento com a coordenação para apoio em Matemática.' }],
      solicitacoes: []
    },
    {
      id: 'A-104', matricula: '2027-004', nome: 'Esther Nascimento', nascimento: '2022-06-18',
      turma: 'Pré II', turno: 'Manhã', status: 'Ativo', mensalidade: 560.00, descontoMensal: 0,
      vencimento: '10/04/2027', dataPagamento: '2027-04-05', obsFinanceira: 'Quitada em dia.',
      statusFinanceiro: 'Pago',
      parcelasAnuais: ['Pago', 'Pago', 'Pago', 'Pago', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente', 'Pendente'],
      frequenciaPercent: 98.0, saude: 'Sem alergias.', obs: 'Adaptação concluída com sucesso.',
      contratante1: { nome: 'Juliana Nascimento', cpf: '456.789.012-34', telefone: '(21) 95432-1098', nacionalidade: 'Brasileira', profissao: 'Professora', endereco: 'Rua Álvaro Alberto, 78 - Santa Cruz, Rio de Janeiro - RJ, CEP 23515-000' },
      contratante2: { nome: '', cpf: '', telefone: '' },
      notas: {
        'Matemática': { av1: 9.5, av2: 9.5, trab: 9.0, rec: 0 },
        'Português': { av1: 9.0, av2: 9.5, trab: 9.5, rec: 0 },
        'Ciências': { av1: 9.0, av2: 9.0, trab: 9.0, rec: 0 },
        'História': { av1: 9.0, av2: 9.0, trab: 9.0, rec: 0 },
        'Geografia': { av1: 9.0, av2: 9.0, trab: 9.0, rec: 0 }
      },
      parecer: 'Excelente interação social, coordenação motora fina em desenvolvimento pleno e muita alegria.',
      comunicadosPessoais: [],
      solicitacoes: []
    }
  ],
  aulasTimeline: [
    { id: 'AUL-MAT-1', diaSemana: 'Segunda-feira', hora: '07:30', horaFim: '08:20', turma: 'Maternal', disciplina: 'Acolhida, Oração & Musicalização', professor: 'Prof.ª Beatriz Lima', tema: 'Canções de rotina e vínculo afetivo • Sala Maternal', ocorrencia: false, avaliacaoProfessor: 'Participou com alegria da roda musical, respondeu ao chamado pelo nome e demonstrou segurança na chegada.' },
    { id: 'AUL-MAT-2', diaSemana: 'Terça-feira', hora: '08:30', horaFim: '09:20', turma: 'Maternal', disciplina: 'Psicomotricidade & Exploração Sensorial', professor: 'Prof.ª Beatriz Lima', tema: 'Circuitos de equilíbrio e texturas • Sala Infantil', ocorrencia: false, avaliacaoProfessor: 'Bom controle motor global ao transpor obstáculos baixos e curiosidade ao manusear diferentes texturas.' },
    { id: 'AUL-1', diaSemana: 'Segunda-feira', hora: '07:30', horaFim: '08:20', turma: '1º Ano Fund. I', disciplina: 'Devocional & Português', professor: 'Prof.ª Ana Paula', tema: 'Leitura coletiva e valores • Sala 01', ocorrencia: false },
    { id: 'AUL-2', hora: '08:30', horaFim: '09:20', turma: 'Pré II', disciplina: 'Linguagem & Movimento', professor: 'Prof.ª Carla Mendes', tema: 'Coordenação motora e contação • Sala Infantil', ocorrencia: false },
    { id: 'AUL-3', hora: '09:30', horaFim: '10:20', turma: '5º Ano Fund. I', disciplina: 'Matemática', professor: 'Prof.ª Helena Costa', tema: 'Frações e porcentagens • Sala 04', ocorrencia: false },
    { id: 'AUL-4', hora: '10:30', horaFim: '11:20', turma: '1º Ano Fund. I', disciplina: 'Matemática', professor: 'Prof.ª Ana Paula', tema: 'Adição com reagrupamento • Sala 01', ocorrencia: false },
    { id: 'AUL-5', hora: '13:00', horaFim: '13:50', turma: '3º Ano Fund. I', disciplina: 'Semi-Integral / Almoço', professor: 'Equipe Peniel', tema: 'Refeição e descanso supervisionado • Refeitório', ocorrencia: false },
    { id: 'AUL-6', hora: '14:00', horaFim: '14:50', turma: '3º Ano Fund. I', disciplina: 'Ciências & Estudo Dirigido', professor: 'Prof. Marcos Ribeiro', tema: 'Ciclo da água e tarefas • Sala 03', ocorrencia: false }
  ],
  presencas: {},
  portariaRegistros: [],
  comunicados: [
    { id: 'C-1', titulo: 'Início do Ano Letivo 2027 e Orientações de Uniforme', destino: 'Todas as Turmas', data: '02/02/2027', mensagem: 'Sejam bem-vindos ao ano letivo de 2027 no Peniel Escola Cristã!' },
    { id: 'C-2', titulo: 'Projeto Bíblico e Cultural da Família', destino: '1º Ano Fund. I', data: '15/03/2027', mensagem: 'Convidamos as famílias do 1º Ano para a apresentação especial sobre valores cristãos e cidadania.' }
  ],
  solicitacoesPais: [
    {
      id: 'SOL-001',
      data: '17/12/2026',
      hora: '10:30',
      alunoId: 'A-101',
      alunoNome: 'Lucas Gabriel Souza',
      turma: '1º Ano Fund. I',
      tipo: 'Saída de Emergência',
      responsavelRetirada: 'Avó Materna — Dona Maria Souza',
      documento: 'RG 12.345.678-9 (anexo: doc_autorizacao_avo.pdf)',
      motivo: 'Consulta médica de urgência no período da manhã.',
      status: 'Pendente'
    }
  ],
  assinaturasDigitais: {},
  contratosSalvos: {}
};

let appState = loadState();
let charts = {};
let currentProntuarioAlunoId = null;
let currentProntuarioTab = 'ficha';
let draggedAulaId = null;
let resizeState = null;

let _presFotosDraft = [];

function handlePresFotosUpload(event) {
  const files = Array.from(event?.target?.files || []);
  if (!files.length) return;
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e?.target?.result;
      if (dataUrl) {
        _presFotosDraft.push({ name: file.name || 'Foto da aula', dataUrl });
        renderPresFotosPreview();
      }
    };
    reader.readAsDataURL(file);
  });
  event.target.value = '';
}

function renderPresFotosPreview() {
  const container = document.getElementById('pres-fotos-preview');
  if (!container) return;
  if (!_presFotosDraft.length) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = _presFotosDraft.map((f, idx) => `
    <div class="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
      <img src="${f.dataUrl}" alt="${f.name || `Foto ${idx + 1}`}" class="w-full h-20 object-cover" />
      <button type="button" onclick="_presFotosDraft.splice(${idx}, 1); renderPresFotosPreview();" class="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center" title="Remover foto">×</button>
    </div>
  `).join('');
}


const DASH_CHART_MODES = ['media', 'aprovacao', 'recuperacao'];
const PED_CHART_MODES = ['media', 'aprovacao'];
const FIN_CHART_MODES = ['receita', 'projecao'];

let dashChartModeIdx = 0;
let pedChartModeIdx = 0;
let finChartModeIdx = 0;
let chartAutoCycleEnabled = true;
let pieFocusIndex = { sideFreq: 0, sideFin: 0, pedDist: 0, finStatus: 0 };

function hexToRgb(hex) {
  const clean = String(hex || '#059669').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function lerpColorHex(hexA, hexB, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(a.r + (b.r - a.r) * clamped);
  const g = Math.round(a.g + (b.g - a.g) * clamped);
  const bl = Math.round(a.b + (b.b - a.b) * clamped);
  return `rgb(${r}, ${g}, ${bl})`;
}

function lerpRgbaString(rgbaA, rgbaB, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const parse = (s) => {
    const m = String(s).match(/rgba?\(([^)]+)\)/i);
    if (!m) return { r: 16, g: 185, b: 129, a: 0.15 };
    const p = m[1].split(',').map(v => parseFloat(v.trim()));
    return { r: p[0] || 0, g: p[1] || 0, b: p[2] || 0, a: p[3] !== undefined ? p[3] : 1 };
  };
  const A = parse(rgbaA), B = parse(rgbaB);
  const r = Math.round(A.r + (B.r - A.r) * clamped);
  const g = Math.round(A.g + (B.g - A.g) * clamped);
  const b = Math.round(A.b + (B.b - A.b) * clamped);
  const a = Number((A.a + (B.a - A.a) * clamped).toFixed(3));
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

let prevDashPalette = { stroke: '#059669', fill: 'rgba(16, 185, 129, 0.15)', bar: 'rgba(5, 150, 105, 0.78)' };
let targetDashPalette = { ...prevDashPalette };
let dashColorAnimStart = 0;

function animateDashboardPalette(nextPalette) {
  prevDashPalette = { ...targetDashPalette };
  targetDashPalette = { ...nextPalette };
  dashColorAnimStart = performance.now();
  const duration = 650;
  function step(now) {
    const rawT = Math.min(1, (now - dashColorAnimStart) / duration);
    const easeT = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
    const ch = charts.dashDisc;
    if (ch && ch.data && ch.data.datasets && ch.data.datasets[0]) {
      const ds = ch.data.datasets[0];
      if (ch.config.type === 'bar') {
        ds.backgroundColor = lerpRgbaString(prevDashPalette.bar, targetDashPalette.bar, easeT);
        ds.borderColor = lerpColorHex(prevDashPalette.stroke, targetDashPalette.stroke, easeT);
      } else {
        ds.borderColor = lerpColorHex(prevDashPalette.stroke, targetDashPalette.stroke, easeT);
        ds.backgroundColor = lerpRgbaString(prevDashPalette.fill, targetDashPalette.fill, easeT);
      }
      ch.update('none');
    }
    if (rawT < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const pieSlicePulsePlugin = {
  id: 'pieSlicePulsePlugin',
  beforeDatasetsDraw(chart) {
    if (chart.config.type !== 'pie' && chart.config.type !== 'doughnut') return;
    const key = chart.$pulseKey;
    if (!key) return;
    const meta = chart.getDatasetMeta(0);
    if (!meta || !meta.data || !meta.data.length) return;
    const activeIdx = (pieFocusIndex[key] ?? 0) % meta.data.length;
    const wave = (1 - Math.cos((Date.now() % 2500) / 2500 * Math.PI * 2)) / 2;
    const scaleFactor = 1 + wave * 0.04;
    meta.data.forEach((arc, idx) => {
      arc.scaleX = idx === activeIdx ? scaleFactor : 1;
      arc.scaleY = idx === activeIdx ? scaleFactor : 1;
    });
  },
  afterDatasetsDraw(chart) {
    if (chart.config.type !== 'pie' && chart.config.type !== 'doughnut') return;
    const key = chart.$pulseKey;
    if (!key) return;
    const meta = chart.getDatasetMeta(0);
    if (!meta || !meta.data || !meta.data.length) return;
    const activeIdx = (pieFocusIndex[key] ?? 0) % meta.data.length;
    const arc = meta.data[activeIdx];
    if (!arc) return;
    const wave = (1 - Math.cos((Date.now() % 2500) / 2500 * Math.PI * 2)) / 2;
    const { ctx } = chart;
    ctx.save();
    ctx.beginPath();
    ctx.arc(arc.x, arc.y, Math.max(8, (arc.outerRadius || 40) * (1 + wave * 0.04) + 3.5), arc.startAngle, arc.endAngle);
    ctx.strokeStyle = `rgba(5, 150, 105, ${(0.18 + wave * 0.45).toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }
};

if (typeof Chart !== 'undefined') {
  Chart.defaults.animation.duration = 700;
  Chart.defaults.animation.easing = 'easeInOutQuart';
  Chart.register(pieSlicePulsePlugin);
}

function isProfessor() { return (appState.sessao?.perfil || '') === 'professor'; }
function isPais() { return (appState.sessao?.perfil || '') === 'pais'; }

function getTurmasDoUsuario() {
  if (isProfessor()) {
    const atrib = appState.sessao?.turmasAtribuidas || [];
    if (atrib.length > 0) return appState.turmas.filter(t => atrib.includes(t.nome));
  }
  if (isPais()) {
    const filhos = getAlunosDoUsuario();
    const nomes = new Set(filhos.map(f => f.turma));
    return appState.turmas.filter(t => nomes.has(t.nome));
  }
  return appState.turmas;
}

function getAlunosDoUsuario() {
  if (isPais()) {
    const ids = appState.sessao?.alunosVinculadosIds || [];
    const cpfSessao = normalizarCpf(appState.sessao?.cpf);
    const filtrados = appState.alunos.filter(a => {
      if (ids.includes(a.id)) return true;
      if (cpfSessao.length === 11 && filtrarAlunosPorResponsavelCpf([a], cpfSessao).length > 0) {
        return true;
      }
      return false;
    });
    return filtrados;
  }
  if (isProfessor()) {
    const turmasNomes = getTurmasDoUsuario().map(t => t.nome);
    return appState.alunos.filter(a => turmasNomes.includes(a.turma));
  }
  return appState.alunos;
}


function abrirChamadaTurma(turmaNome) {
  const sel = document.getElementById('pres-turma-select');
  if (sel) sel.value = turmaNome;
  switchTab('pedagogico');
  switchPedagogicoSubtab('presenca');
}

function renderProfessorDashboard() {
  const turmas = getTurmasDoUsuario();
  const turmasNomes = turmas.map(t => t.nome);
  const cardsEl = document.getElementById('prof-turmas-cards');
  if (cardsEl) {
    cardsEl.innerHTML = turmas.map(t => {
      const qtd = appState.alunos.filter(a => a.turma === t.nome).length;
      return `<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase text-emeraldBrand">${t.segmento}</span>
            <h4 class="text-base font-extrabold text-slate-900">${t.nome}</h4>
            <p class="text-xs text-slate-500">${t.turno} • ${qtd} aluno(s)</p>
          </div>
          <span class="w-9 h-9 rounded-xl bg-emeraldBrand-light text-emeraldBrand flex items-center justify-center"><i class="fa-solid fa-chalkboard-user"></i></span>
        </div>
        <div class="flex gap-2">
          <button type="button" onclick="document.getElementById('pres-turma-select').value='${t.nome}'; switchTab('pedagogico'); switchPedagogicoSubtab('presenca');" class="flex-1 py-1.5 rounded-lg bg-white hover:bg-emeraldBrand-light text-emeraldBrand-dark border border-slate-200 text-xs font-bold transition">Chamada</button>
          <button type="button" onclick="document.getElementById('ped-turma-select').value='${t.nome}'; switchTab('pedagogico'); switchPedagogicoSubtab('notas');" class="flex-1 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition">Notas</button>
        </div>
      </div>`;
    }).join('') || '<p class="text-xs text-slate-500">Nenhuma turma atribuída ao seu perfil.</p>';
  }

  const solicitacoes = (appState.solicitacoesPais || []).filter(s => turmasNomes.includes(s.turma));
  const pendentes = solicitacoes.filter(s => s.status === 'Pendente').length;
  const badge = document.getElementById('prof-alertas-badge');
  if (badge) badge.textContent = `${pendentes} pendente(s)`;

  const listaEl = document.getElementById('prof-alertas-lista');
  if (listaEl) {
    listaEl.innerHTML = solicitacoes.map(s => `
      <div class="p-3.5 rounded-xl border ${s.status === 'Pendente' ? 'bg-rose-50/70 border-rose-200' : 'bg-slate-50 border-slate-200'} flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${s.tipo === 'Saída de Emergência' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'}">${s.tipo}</span>
            <strong class="text-slate-900">${s.alunoNome}</strong>
            <span class="text-slate-500">(${s.turma}) • ${s.data} às ${s.hora}</span>
          </div>
          <p class="text-slate-700"><strong>Retirada:</strong> ${s.responsavelRetirada} • <strong>Motivo:</strong> ${s.motivo}</p>
          ${s.documento ? `<p class="text-[11px] text-emeraldBrand-dark font-semibold"><i class="fa-solid fa-paperclip mr-1"></i>${s.documento}</p>` : ''}
        </div>
        <div class="flex items-center gap-2">
          ${s.status === 'Pendente'
            ? `<button type="button" onclick="confirmarCienteSolicitacao('${s.id}')" class="px-3 py-1.5 rounded-xl bg-emeraldBrand hover:bg-emeraldBrand-dark text-white text-xs font-bold transition">Marcar Ciente</button>`
            : `<span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold"><i class="fa-solid fa-check mr-1"></i>${s.status}</span>`
          }
        </div>
      </div>
    `).join('') || '<p class="text-xs text-slate-500 py-3">Nenhuma solicitação de pais para suas turmas no momento.</p>';
  }
}

function confirmarCienteSolicitacao(solId) {
  const sol = (appState.solicitacoesPais || []).find(s => s.id === solId);
  if (!sol) return;
  sol.status = 'Ciente';
  saveState();
  renderProfessorDashboard();
  showToast(`Solicitação de ${sol.alunoNome} marcada como Ciente.`, 'success');
}

function renderPortalPais() {
  const filhos = getAlunosDoUsuario();
  const filho = filhos[0];
  if (!filho) return;
  const corte = getMediaAprovacao();
  const mediaGeral = calcMediaGeralAluno(filho).toFixed(1);

  const header = document.getElementById('pais-filho-header');
  if (header) {
    header.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 rounded-2xl bg-white/20 text-white font-extrabold text-xl flex items-center justify-center">${filho.nome.charAt(0)}</div>
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-200">Portal da Família • Acesso Exclusivo ao Filho</span>
            <h2 class="text-xl font-extrabold">${filho.nome}</h2>
            <p class="text-xs text-emerald-100">Matrícula: ${filho.matricula || '—'} • ${filho.turma} (${filho.turno})</p>
          </div>
        </div>
        <div class="flex gap-3 text-center">
          <div class="px-3.5 py-2 rounded-xl bg-white/15"><span class="text-[10px] uppercase block text-emerald-100">Frequência</span><strong class="text-lg">${filho.frequenciaPercent || 95}%</strong></div>
          <div class="px-3.5 py-2 rounded-xl bg-white/15"><span class="text-[10px] uppercase block text-emerald-100">Média Geral</span><strong class="text-lg">${mediaGeral}</strong></div>
        </div>
      </div>
    `;
  }

  const notasBody = document.getElementById('pais-notas-body');
  if (notasBody) {
    notasBody.innerHTML = Object.entries(filho.notas || {}).map(([d, n]) => {
      const m = calcMediaDisciplina(n);
      const sit = m >= corte ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">Aprovado</span>' : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">Recup.</span>';
      return `<tr><td class="py-2 px-3 font-semibold">${d}</td><td class="py-2 px-2 text-center">${Number(n.av1||0).toFixed(1)}</td><td class="py-2 px-2 text-center">${Number(n.av2||0).toFixed(1)}</td><td class="py-2 px-2 text-center">${Number(n.trab||0).toFixed(1)}</td><td class="py-2 px-2 text-center">${Number(n.rec||0).toFixed(1)}</td><td class="py-2 px-2 text-center font-extrabold">${m.toFixed(1)}</td><td class="py-2 px-2 text-center">${sit}</td></tr>`;
    }).join('');
  }
  const parecerBox = document.getElementById('pais-parecer-box');
  if (parecerBox) parecerBox.innerHTML = `<strong class="block text-slate-900 mb-1">Relatório / Parecer Descritivo:</strong><p>${filho.parecer || 'Nenhum parecer registrado até o momento.'}</p>`;

  const liq = valorLiquidoParcela(filho);
  const parcels = garantirParcelasAnuais(filho);
  const totalAnual = liq * 12;
  const pagas = parcels.filter(s => s === 'Pago').length;
  const totalPago = pagas * liq;
  const totalPendente = totalAnual - totalPago;

  const finRes = document.getElementById('pais-fin-resumo');
  if (finRes) {
    finRes.className = 'grid grid-cols-1 md:grid-cols-3 gap-3';
    finRes.innerHTML = `
      <div onclick="selecionarCardFinanceiroPais('anual', '${filho.id}', ${totalAnual})" role="button" tabindex="0" class="group p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200 hover:border-emeraldBrand/50 transition cursor-pointer flex flex-col justify-between gap-2.5 shadow-2xs">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase text-slate-400 block">Total Anual (12x)</span>
            <strong class="text-sm font-extrabold text-slate-900">${formatBRL(totalAnual)}</strong>
          </div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200">Analisar</span>
        </div>
        <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/70" onclick="event.stopPropagation()">
          <button type="button" onclick="executarPagamentoNoCardPais('Pix', 'anual', '${filho.id}', ${totalAnual})" class="px-2 py-1 rounded-lg bg-emeraldBrand-light hover:bg-emeraldBrand/20 text-emeraldBrand-dark text-[10px] font-extrabold flex items-center gap-1"><i class="fa-brands fa-pix"></i>Pix</button>
          <button type="button" onclick="executarPagamentoNoCardPais('Boleto', 'anual', '${filho.id}', ${totalAnual})" class="px-2 py-1 rounded-lg bg-white hover:bg-slate-200 text-slate-700 border border-slate-200 text-[10px] font-extrabold flex items-center gap-1"><i class="fa-solid fa-barcode"></i>Boleto</button>
          <button type="button" onclick="executarPagamentoNoCardPais('Cartão', 'anual', '${filho.id}', ${totalAnual})" class="px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 text-[10px] font-extrabold flex items-center gap-1"><i class="fa-solid fa-credit-card"></i>Cartão</button>
        </div>
      </div>

      <div onclick="selecionarCardFinanceiroPais('pago', '${filho.id}', ${totalPago})" role="button" tabindex="0" class="group p-3.5 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200 hover:border-emerald-400 transition cursor-pointer flex flex-col justify-between gap-2.5 shadow-2xs">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase text-emerald-700 block">Total Pago (${pagas}/12)</span>
            <strong class="text-sm font-extrabold text-emerald-900">${formatBRL(totalPago)}</strong>
          </div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-emerald-800 border border-emerald-200">Extrato</span>
        </div>
        <div class="flex flex-wrap gap-1.5 pt-2 border-t border-emerald-200/70" onclick="event.stopPropagation()">
          <button type="button" onclick="executarPagamentoNoCardPais('Pix', 'pago', '${filho.id}', ${totalPago})" class="px-2 py-1 rounded-lg bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold flex items-center gap-1"><i class="fa-brands fa-pix"></i>Pix</button>
          <button type="button" onclick="executarPagamentoNoCardPais('Boleto', 'pago', '${filho.id}', ${totalPago})" class="px-2 py-1 rounded-lg bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold flex items-center gap-1"><i class="fa-solid fa-barcode"></i>Recibo</button>
          <button type="button" onclick="executarPagamentoNoCardPais('Cartão', 'pago', '${filho.id}', ${totalPago})" class="px-2 py-1 rounded-lg bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold flex items-center gap-1"><i class="fa-solid fa-credit-card"></i>Cartão</button>
        </div>
      </div>

      <div onclick="selecionarCardFinanceiroPais('saldo', '${filho.id}', ${totalPendente})" role="button" tabindex="0" class="group p-3.5 rounded-2xl bg-amber-50/80 hover:bg-amber-100/80 border border-amber-200 hover:border-amber-400 transition cursor-pointer flex flex-col justify-between gap-2.5 shadow-2xs">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase text-amber-700 block">Saldo a Pagar (${12 - pagas}/12)</span>
            <strong class="text-sm font-extrabold text-amber-900">${formatBRL(totalPendente)}</strong>
          </div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-amber-800 border border-amber-200">Pagar</span>
        </div>
        <div class="flex flex-wrap gap-1.5 pt-2 border-t border-amber-200/70" onclick="event.stopPropagation()">
          <button type="button" onclick="executarPagamentoNoCardPais('Pix', 'saldo', '${filho.id}', ${totalPendente})" class="px-2 py-1 rounded-lg bg-emeraldBrand hover:bg-emeraldBrand-dark text-white text-[10px] font-extrabold flex items-center gap-1"><i class="fa-brands fa-pix"></i>Pix</button>
          <button type="button" onclick="executarPagamentoNoCardPais('Boleto', 'saldo', '${filho.id}', ${totalPendente})" class="px-2 py-1 rounded-lg bg-white hover:bg-amber-50 text-amber-900 border border-amber-300 text-[10px] font-extrabold flex items-center gap-1"><i class="fa-solid fa-barcode"></i>Boleto</button>
          <button type="button" onclick="executarPagamentoNoCardPais('Cartão', 'saldo', '${filho.id}', ${totalPendente})" class="px-2 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-extrabold flex items-center gap-1"><i class="fa-solid fa-credit-card"></i>Cartão</button>
        </div>
      </div>
    `;
  }
  const parcGrid = document.getElementById('pais-parcelas-grid');
  if (parcGrid) {
    const anoLetivo = appState.escola?.anoLetivo || '2027';
    const diaVenc = String(appState.escola?.diaVencimento || 10).padStart(2, '0');
    parcGrid.innerHTML = parcels.map((st, idx) => {
      const cls = st === 'Pago'
        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
        : (st === 'Atrasado'
          ? 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100'
          : 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100');
      const regMes = (filho.registrosMensalidades && filho.registrosMensalidades[idx]) || {};
      const mesNum = String(idx + 1).padStart(2, '0');
      const vencMes = regMes.vencimento || `${diaVenc}/${mesNum}/${anoLetivo}`;
      const formaMes = regMes.formaPagamento || (st === 'Pago' ? (filho.formaPagamento || 'PIX') : 'A definir');
      const pagtoMes = regMes.dataPagamento ? regMes.dataPagamento.split('-').reverse().join('/') : (st === 'Pago' && filho.dataPagamento ? filho.dataPagamento.split('-').reverse().join('/') : '—');
      const subDet = st === 'Pago' ? `Pago ${pagtoMes}` : `Venc. ${vencMes}`;
      return `
        <button
          type="button"
          onclick="abrirDetalheMesPais('${filho.id}', ${idx})"
          class="group p-2.5 rounded-xl border ${cls} text-center transition cursor-pointer hover:scale-[1.03] hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-emeraldBrand/50 flex flex-col items-center justify-between gap-0.5"
          title="Clique para ver detalhes, registrar pagamento ou comprovante de ${MESES_ANO[idx]}/${anoLetivo}"
        >
          <div class="flex items-center justify-center gap-1 w-full">
            <span class="text-[10px] font-extrabold">${MESES_ANO[idx]}</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[8px] opacity-60 group-hover:opacity-100"></i>
          </div>
          <div class="text-[10px] font-bold mt-0.5">${formatBRL(liq)}</div>
          <div class="text-[9px] font-extrabold uppercase mt-0.5">${st}</div>
          <div class="text-[8px] opacity-80 leading-tight truncate w-full">${subDet} • ${formaMes}</div>
        </button>
      `;
    }).join('');
  }

  const portLista = document.getElementById('pais-portaria-lista');
  if (portLista) {
    const regs = (appState.portariaRegistros || []).filter(r => r.alunoId === filho.id);
    portLista.innerHTML = regs.map(r => `
      <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
        <div>
          <span class="font-extrabold ${r.tipo === 'Entrada' ? 'text-emerald-700' : (r.tipo === 'Saída' ? 'text-blue-700' : 'text-rose-700')}">${r.tipo}</span>
          <span class="text-slate-600 ml-1">${r.responsavel}</span>
        </div>
        <span class="font-bold text-slate-700">${r.data.split('-').reverse().join('/')} ${r.hora}</span>
      </div>
    `).join('') || '<p class="text-xs text-slate-500">Nenhum registro de entrada/saída lançado hoje.</p>';
  }

  const solLista = document.getElementById('pais-solicitacoes-lista');
  if (solLista) {
    const minhas = (appState.solicitacoesPais || []).filter(s => s.alunoId === filho.id);
    solLista.innerHTML = minhas.map(s => `
      <div class="p-2.5 rounded-xl bg-slate-50 border text-[11px] flex items-center justify-between gap-2">
        <div><strong>${s.tipo}</strong> (${s.hora}) • ${s.responsavelRetirada}${s.documento ? ` <span class="text-emeraldBrand-dark">[Doc anexado]</span>` : ''}</div>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${s.status === 'Pendente' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${s.status}</span>
      </div>
    `).join('');
  }

  const comLista = document.getElementById('pais-comunicados-lista');
  if (comLista) {
    const coms = appState.comunicados.filter(c => c.destino === 'Todas as Turmas' || c.destino === filho.turma);
    comLista.innerHTML = coms.map(c => `
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
        <div class="flex justify-between gap-2 font-bold text-slate-900"><span>${c.titulo}</span><span class="text-emeraldBrand text-[10px]">${c.data}</span></div>
        <p class="text-slate-600 mt-1">${c.mensagem}</p>
      </div>
    `).join('') || '<p class="text-xs text-slate-500">Sem comunicados no momento.</p>';
  }

  const assStatus = document.getElementById('pais-assinatura-status');
  const assArea = document.getElementById('pais-assinatura-area');
  const assReg = (appState.assinaturasDigitais || {})[filho.id];
  if (assReg) {
    if (assStatus) { assStatus.textContent = 'Assinado Digitalmente'; assStatus.className = 'px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800'; }
    if (assArea) {
      assArea.innerHTML = `<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1">
        <p class="font-extrabold text-emerald-900"><i class="fa-solid fa-circle-check mr-1"></i>Contrato 2027 & Rematrícula Assinados Digitalmente!</p>
        <p class="text-emerald-800"><strong>Responsável:</strong> ${assReg.responsavel}</p>
        <p class="text-emerald-800"><strong>Data/Hora:</strong> ${assReg.dataHora}</p>
        <p class="text-[11px] text-emerald-700 font-mono"><strong>Hash de Validação:</strong> ${assReg.hash}</p>
      </div>`;
    }
  } else {
    if (assStatus) { assStatus.textContent = 'Pendente'; assStatus.className = 'px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800'; }
    if (assArea) {
      assArea.innerHTML = `
        <p class="text-xs text-slate-600">Contrato de Prestação de Serviços Educacionais 2027 • <strong>${filho.nome}</strong> • Anuidade: <strong>${formatBRL(totalAnual)}</strong> (12x ${formatBRL(liq)}).</p>
        <input id="pais-ass-nome" type="text" value="${appState.sessao?.usuario || filho.contratante1?.nome || ''}" placeholder="Digite seu nome completo para assinar" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold" />
        <label class="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
          <input id="pais-ass-aceite" type="checkbox" class="mt-0.5 rounded text-emeraldBrand" />
          <span>Declaro que li e concordo com os termos do Contrato 2027 e confirmo a rematrícula.</span>
        </label>
        <button type="button" onclick="assinarContratoDigitalPais('${filho.id}')" class="px-4 py-2.5 rounded-xl bg-emeraldBrand hover:bg-emeraldBrand-dark text-white text-xs font-bold transition flex items-center gap-1.5">
          <i class="fa-solid fa-signature"></i> Assinar Digitalmente Contrato & Rematrícula
        </button>
      `;
    }
  }

  renderAulasCompletoNoPortalPais();
}

function ehTurmaMaternal(turmaNome) {
  return String(turmaNome || '').toLowerCase().includes('maternal');
}

function obterAvaliacaoProfessorAluno(aluno, registroPresenca = null) {
  const isMat = ehTurmaMaternal(aluno?.turma);
  const avaliacaoDireta =
    registroPresenca?.avaliacaoProfessor ||
    registroPresenca?.avaliacao ||
    aluno?.avaliacaoProfessor ||
    aluno?.parecer ||
    '';

  if (avaliacaoDireta) {
    return {
      exibir: true,
      obrigatoriaPorMaternal: isMat,
      texto: avaliacaoDireta,
      eixos: isMat
        ? {
            socioemocional: aluno?.avaliacaoMaternal?.socioemocional || 'Boa interação com colegas e acolhimento aos combinados da rotina.',
            linguagem: aluno?.avaliacaoMaternal?.linguagem || 'Expressão oral em desenvolvimento com compreensão de comandos simples.',
            motricidade: aluno?.avaliacaoMaternal?.motricidade || 'Coordenação motora global e fina ativa nas vivências práticas.',
            rotinaCuidados: aluno?.avaliacaoMaternal?.rotinaCuidados || 'Acompanhamento regular de alimentação, repouso e higiene.'
          }
        : null
    };
  }

  return {
    exibir: isMat,
    obrigatoriaPorMaternal: isMat,
    texto: isMat
      ? 'Avaliação do Maternal em acompanhamento contínuo pela professora regente.'
      : '',
    eixos: isMat
      ? {
          socioemocional: 'Interação e vínculo em observação contínua.',
          linguagem: 'Comunicação e escuta em desenvolvimento.',
          motricidade: 'Exploração corporal e coordenação em atividade.',
          rotinaCuidados: 'Alimentação, descanso e cuidados diários acompanhados.'
        }
      : null
  };
}

function renderCalendarioAulasDiaHoraEAvaliacao(aluno) {
  if (!aluno) return '';
  const isMat = ehTurmaMaternal(aluno.turma);
  const diasOrdem = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'];
  const aulasTurma = (appState.aulasTimeline || []).filter((a) => a.turma === aluno.turma);
  const avaliacao = obterAvaliacaoProfessorAluno(aluno);

  const gradeDiasHtml = diasOrdem
    .map((dia) => {
      const aulasDia = aulasTurma
        .filter((a) => (a.diaSemana || 'Segunda-feira') === dia)
        .sort((x, y) => horaParaMinutos(x.hora) - horaParaMinutos(y.hora));

      const itensDia = aulasDia.length
        ? aulasDia
            .map(
              (a) => `
              <div class="p-2.5 rounded-xl bg-white border border-slate-200/80 space-y-1">
                <div class="flex items-center justify-between gap-2 text-[11px]">
                  <span class="font-extrabold text-emeraldBrand-dark"><i class="fa-regular fa-clock mr-1"></i>${a.hora} – ${a.horaFim || calcularTerminoPadrao(a.hora, 50)}</span>
                  <span class="text-slate-500 font-semibold truncate">${a.professor || 'Prof.ª'}</span>
                </div>
                <p class="text-xs font-bold text-slate-900">${a.disciplina}</p>
                ${a.tema ? `<p class="text-[11px] text-slate-600">${a.tema}</p>` : ''}
                ${
                  a.avaliacaoProfessor || isMat
                    ? `<p class="text-[11px] text-amber-900 bg-amber-50/90 border border-amber-200/80 rounded-lg px-2 py-1 mt-1"><strong>Avaliação do Professor:</strong> ${a.avaliacaoProfessor || avaliacao.texto}</p>`
                    : ''
                }
              </div>
            `
            )
            .join('')
        : `<p class="text-[11px] text-slate-400 italic py-2">Sem aula cadastrada para ${dia}.</p>`;

      return `
        <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
          <div class="flex items-center justify-between border-b border-slate-200/70 pb-1.5">
            <span class="text-xs font-extrabold text-slate-800">${dia}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emeraldBrand-light text-emeraldBrand-dark">${aulasDia.length} aula(s)</span>
          </div>
          <div class="space-y-2">${itensDia}</div>
        </div>
      `;
    })
    .join('');

  const blocoAvaliacaoMaternalHtml = avaliacao.exibir
    ? `
      <div class="p-4 rounded-2xl border ${isMat ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'} space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h4 class="text-xs font-extrabold uppercase tracking-wider ${isMat ? 'text-amber-900' : 'text-slate-800'}">
            <i class="fa-solid fa-clipboard-check mr-1"></i>
            Avaliação do Professor ${isMat ? '• Maternal (Obrigatória)' : '• Registro Pedagógico'}
          </h4>
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${isMat ? 'bg-amber-200/80 text-amber-950' : 'bg-emeraldBrand-light text-emeraldBrand-dark'}">
            ${aluno.turma}
          </span>
        </div>
        <p class="text-xs text-slate-800 leading-relaxed">${avaliacao.texto}</p>
        ${
          avaliacao.eixos
            ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
              <div class="p-2.5 rounded-xl bg-white/90 border border-amber-200/70"><strong class="block text-[10px] uppercase text-amber-800">Socioemocional</strong><span>${avaliacao.eixos.socioemocional}</span></div>
              <div class="p-2.5 rounded-xl bg-white/90 border border-amber-200/70"><strong class="block text-[10px] uppercase text-amber-800">Linguagem & Oralidade</strong><span>${avaliacao.eixos.linguagem}</span></div>
              <div class="p-2.5 rounded-xl bg-white/90 border border-amber-200/70"><strong class="block text-[10px] uppercase text-amber-800">Coordenação & Movimento</strong><span>${avaliacao.eixos.motricidade}</span></div>
              <div class="p-2.5 rounded-xl bg-white/90 border border-amber-200/70"><strong class="block text-[10px] uppercase text-amber-800">Rotina, Sono & Cuidados</strong><span>${avaliacao.eixos.rotinaCuidados}</span></div>
            </div>
          `
            : ''
        }
      </div>
    `
    : '';

  return `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-800">
            <i class="fa-solid fa-calendar-days text-emeraldBrand mr-1"></i>
            Calendário de Aulas (Dia da Semana & Horário) • ${aluno.turma}
          </h4>
          <p class="text-[11px] text-slate-500">Dias, horários de início/término e avaliação do professor quando aplicável ou no Maternal</p>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
        ${gradeDiasHtml}
      </div>
      ${blocoAvaliacaoMaternalHtml}
    </div>
  `;
}


function calcularFrequenciaDetalhadaAluno(alunoId) {
  let totalAulas = 0;
  let presencas = 0;
  let faltas = 0;
  let justificadas = 0;
  const historico = [];

  Object.values(appState.presencas || {}).forEach((reg) => {
    const item = reg && reg.registros ? reg.registros[alunoId] : null;
    if (!item) return;
    totalAulas += 1;
    if (item.status === 'P') presencas += 1;
    else if (item.status === 'F') faltas += 1;
    else if (item.status === 'J') justificadas += 1;

    historico.push({
      data: reg.data || '',
      turma: reg.turma || '',
      professor: reg.professor || '',
      conteudo: reg.conteudo || 'Conteúdo não registrado',
      avaliacao: reg.avaliacao || '',
      fotos: Array.isArray(reg.fotos) ? reg.fotos : [],
      status: item.status || 'P',
      obs: item.obs || ''
    });
  });

  historico.sort((a, b) => String(b.data).localeCompare(String(a.data)));

  if (totalAulas === 0) {
    const baseFreq = Number(
      (appState.alunos.find((a) => a.id === alunoId)?.frequenciaPercent) ?? 95
    );
    const freqEfetiva = Number(baseFreq.toFixed(1));
    return {
      totalAulas: 0,
      presencas: 0,
      faltas: 0,
      justificadas: 0,
      percentualPresenca: freqEfetiva,
      percentualFaltas: Number(Math.max(0, 100 - freqEfetiva).toFixed(1)),
      historico: []
    };
  }

  const percentualPresenca = Number((((presencas + justificadas) / totalAulas) * 100).toFixed(1));
  const percentualFaltas = Number(((faltas / totalAulas) * 100).toFixed(1));

  return {
    totalAulas,
    presencas,
    faltas,
    justificadas,
    percentualPresenca,
    percentualFaltas,
    historico
  };
}

function gerarAlertasReprovacaoEFocoEstudo(aluno, freqInfo) {
  const corteNota = getMediaAprovacao();
  const metaFreq = getMetaFrequencia();
  const alertas = [];
  const focosEstudo = [];

  const pctFreq = freqInfo ? freqInfo.percentualPresenca : Number(aluno.frequenciaPercent ?? 100);
  const faltasQtd = freqInfo ? freqInfo.faltas : 0;

  if (pctFreq < metaFreq) {
    alertas.push({
      nivel: 'critico',
      titulo: 'Alerta de Risco de Reprovação por Faltas',
      detalhe: `Frequência atual em ${pctFreq}% (meta mínima exigida: ${metaFreq}% • ${faltasQtd} falta(s) registrada(s)). Acompanhe imediatamente a assiduidade e justifique ausências com atestado/comprovante na secretaria.`
    });
  } else if (faltasQtd >= 2 || pctFreq < metaFreq + 10) {
    alertas.push({
      nivel: 'atencao',
      titulo: 'Atenção à Frequência Escolar',
      detalhe: `Frequência em ${pctFreq}% (meta: ${metaFreq}% • ${faltasQtd} falta(s)). Mantenha a presença regular para evitar acúmulo de faltas.`
    });
  }

  const disciplinasAbaixo = [];
  Object.entries(aluno.notas || {}).forEach(([disc, notasObj]) => {
    const media = calcMediaDisciplina(notasObj);
    if (media < corteNota) {
      disciplinasAbaixo.push({ disc, media, notasObj });
      const pontosFaltantes = Number((corteNota - media).toFixed(1));
      alertas.push({
        nivel: media < corteNota - 1.5 ? 'critico' : 'atencao',
        titulo: `Alerta de Nota em ${disc} (Média ${media.toFixed(1)} • Corte ${corteNota.toFixed(1)})`,
        detalhe: `Média abaixo do mínimo (${corteNota.toFixed(1)}). Faltam ${pontosFaltantes.toFixed(1)} ponto(s) de referência para atingir a média.`
      });

      const sugestoesPorDisciplina = {
        'Matemática': 'Revise operações básicas, resolução de problemas passo a passo e exercícios práticos diários de 20 minutos com o filho.',
        'Português': 'Pratique leitura em voz alta, identificação da ideia central dos textos, ortografia e produção de frases/parágrafos.',
        'Ciências': 'Releia os resumos das aulas, observe fenômenos do cotidiano e faça perguntas orais sobre os conceitos estudados.',
        'História': 'Monte uma linha do tempo simples dos conteúdos vistos em sala e converse sobre causa e consequência dos eventos.',
        'Geografia': 'Explore mapas, localização, paisagens e relações entre sociedade e ambiente com exemplos práticos.'
      };

      focosEstudo.push({
        disciplina: disc,
        media: media.toFixed(1),
        meta: corteNota.toFixed(1),
        orientacao: sugestoesPorDisciplina[disc] || `Reforce os conteúdos recentes de ${disc} junto com o filho e revise as atividades avaliativas.`
      });
    }
  });

  if (focosEstudo.length === 0) {
    focosEstudo.push({
      disciplina: 'Manutenção e Aprofundamento',
      media: calcMediaGeralAluno(aluno).toFixed(1),
      meta: corteNota.toFixed(1),
      orientacao: 'Notas dentro da média! Dedique 15–20 minutos por dia para acompanhar as tarefas de casa, leitura e revisão leve dos temas da semana.'
    });
  }

  return { alertas, focosEstudo, disciplinasAbaixo };
}

function renderAulasCompletoNoPortalPais() {
  const filhos = getAlunosDoUsuario();
  const filho = filhos[0];
  const painelPais = document.getElementById('portal-pais-panel');
  if (!filho || !painelPais) return;

  let container = document.getElementById('pais-aulas-completas-section');
  if (!container) {
    container = document.createElement('div');
    container.id = 'pais-aulas-completas-section';
    container.className = 'bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-5 mt-5';
    painelPais.appendChild(container);
  }

  const freqInfo = calcularFrequenciaDetalhadaAluno(filho.id);
  const { alertas, focosEstudo } = gerarAlertasReprovacaoEFocoEstudo(filho, freqInfo);

  const aulasDaTurma = (appState.aulasTimeline || []).filter((a) => a.turma === filho.turma);
  const registrosPresencaTurma = Object.values(appState.presencas || {}).filter((r) => r.turma === filho.turma);
  const avisosDaTurma = (appState.comunicados || []).filter(
    (c) => c.destino === 'Todas as Turmas' || c.destino === filho.turma
  );

  const alertasHtml = alertas.map((al) => {
    const isCrit = al.nivel === 'critico';
    return `
      <div class="p-3.5 rounded-xl border ${isCrit ? 'bg-rose-50 border-rose-300 text-rose-950' : 'bg-amber-50 border-amber-300 text-amber-950'}">
        <div class="flex items-center gap-2 font-extrabold text-xs">
          <i class="fa-solid ${isCrit ? 'fa-triangle-exclamation text-rose-600' : 'fa-circle-exclamation text-amber-600'}"></i>
          <span>${al.titulo}</span>
        </div>
        <p class="text-xs mt-1 leading-relaxed">${al.detalhe}</p>
      </div>
    `;
  }).join('');

  const focoHtml = focosEstudo.map((f) => `
    <div class="p-3.5 rounded-xl bg-emeraldBrand-light/50 border border-emeraldBrand/25 space-y-1">
      <div class="flex items-center justify-between gap-2 text-xs">
        <strong class="text-emeraldBrand-dark font-extrabold">${f.disciplina}</strong>
        <span class="px-2 py-0.5 rounded-full bg-white text-slate-800 font-bold border border-emeraldBrand/20">Média ${f.media} / Corte ${f.meta}</span>
      </div>
      <p class="text-xs text-slate-700 leading-relaxed">${f.orientacao}</p>
    </div>
  `).join('');

  const aulasDiarioHtml = registrosPresencaTurma.length
    ? registrosPresencaTurma
        .sort((a, b) => String(b.data || '').localeCompare(String(a.data || '')))
        .map((reg) => {
          const meuReg = (reg.registros && reg.registros[filho.id]) || { status: 'P', obs: '' };
          const statusLabel = meuReg.status === 'F' ? 'Falta' : (meuReg.status === 'J' ? 'Falta Justificada' : 'Presente');
          const statusBadge = meuReg.status === 'F'
            ? 'bg-rose-100 text-rose-800'
            : (meuReg.status === 'J' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800');
          const fotos = Array.isArray(reg.fotos) ? reg.fotos : [];
          const fotosHtml = fotos.length
            ? `<div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2.5">${fotos.map((srcImg, idx) => `
                <figure class="rounded-xl overflow-hidden border border-slate-200 bg-white">
                  <img src="${srcImg}" alt="Foto da aula ${reg.data} #${idx + 1}" class="w-full h-28 object-cover" />
                </figure>
              `).join('')}</div>`
            : `<p class="text-[11px] text-slate-400 mt-1.5"><i class="fa-regular fa-image mr-1"></i>Sem fotos anexadas nesta aula.</p>`;

          return `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <strong class="text-slate-900">Aula em ${reg.data ? reg.data.split('-').reverse().join('/') : '—'}</strong>
                  <span class="text-slate-500 ml-1">• ${reg.professor || 'Professor(a)'}</span>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${statusBadge}">${statusLabel}</span>
              </div>
              <p class="text-slate-800"><strong>Conteúdo trabalhado:</strong> ${reg.conteudo || 'Não informado'}</p>
              <p class="text-slate-700"><strong>Avaliação / Atividade:</strong> ${reg.avaliacao || filho.parecer || 'Acompanhamento contínuo em sala de aula.'}</p>
              ${meuReg.obs ? `<p class="text-slate-600"><strong>Observação da chamada:</strong> ${meuReg.obs}</p>` : ''}
              ${fotosHtml}
            </div>
          `;
        }).join('')
    : `<div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1">
        <p class="font-bold text-slate-900">Grade e Conteúdos Previstos da Turma (${filho.turma})</p>
        ${aulasDaTurma.length
          ? aulasDaTurma.map((a) => `<p>• <strong>${a.hora}–${a.horaFim || ''}</strong>: ${a.disciplina} (${a.professor || '—'}) — ${a.tema || 'Atividade regular'}</p>`).join('')
          : '<p>Nenhuma aula registrada ainda para esta data/turma.</p>'}
      </div>`;

  const avisosHtml = avisosDaTurma.length
    ? avisosDaTurma.map((av) => `
        <div class="p-3 rounded-xl bg-amber-50/50 border border-amber-200/80 text-xs">
          <div class="flex items-center justify-between gap-2">
            <strong class="text-slate-900">${av.titulo}</strong>
            <span class="text-[11px] font-bold text-emeraldBrand-dark">${av.data} • ${av.destino}</span>
          </div>
          <p class="text-slate-700 mt-1">${av.mensagem}</p>
        </div>
      `).join('')
    : '<p class="text-xs text-slate-500">Nenhum aviso escolar no momento.</p>';

  container.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
      <div>
        <h3 class="text-base font-extrabold text-slate-900">
          <i class="fa-solid fa-chalkboard-user text-emeraldBrand mr-1.5"></i>
          Acompanhamento Completo das Aulas • ${filho.nome}
        </h3>
        <p class="text-xs text-slate-500">Relatório, conteúdo, avaliação, fotos, presença/faltas, alertas e avisos escolares</p>
      </div>
      <span class="px-3 py-1 rounded-full text-xs font-extrabold bg-emeraldBrand-light text-emeraldBrand-dark">
        Presença: ${freqInfo.percentualPresenca}% • Faltas: ${freqInfo.faltas}
      </span>
    </div>

    ${renderCalendarioAulasDiaHoraEAvaliacao(filho)}

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
        <span class="text-[10px] font-bold uppercase text-emerald-700 block">Presença</span>
        <strong class="text-sm font-extrabold text-emerald-900">${freqInfo.percentualPresenca}% (${freqInfo.presencas} P)</strong>
      </div>
      <div class="p-3 rounded-xl bg-rose-50 border border-rose-200">
        <span class="text-[10px] font-bold uppercase text-rose-700 block">Faltas</span>
        <strong class="text-sm font-extrabold text-rose-900">${freqInfo.faltas} (${freqInfo.percentualFaltas}%)</strong>
      </div>
      <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
        <span class="text-[10px] font-bold uppercase text-amber-700 block">Justificadas</span>
        <strong class="text-sm font-extrabold text-amber-900">${freqInfo.justificadas}</strong>
      </div>
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
        <span class="text-[10px] font-bold uppercase text-slate-500 block">Média Geral</span>
        <strong class="text-sm font-extrabold text-slate-900">${calcMediaGeralAluno(filho).toFixed(1)}</strong>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="space-y-2.5">
        <h4 class="text-xs font-extrabold uppercase tracking-wider text-rose-700">
          <i class="fa-solid fa-bell mr-1"></i>Alertas de Faltas e Notas
        </h4>
        ${alertasHtml || '<div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">Sem alertas críticos: frequência e notas dentro do esperado.</div>'}
      </div>

      <div class="space-y-2.5">
        <h4 class="text-xs font-extrabold uppercase tracking-wider text-emeraldBrand-dark">
          <i class="fa-solid fa-book-open mr-1"></i>O que Focar para Estudar com o Filho
        </h4>
        ${focoHtml}
      </div>
    </div>

    <div class="space-y-2.5">
      <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-700">
        <i class="fa-solid fa-file-lines mr-1"></i>Relatório, Conteúdo, Avaliação e Fotos das Aulas
      </h4>
      <div class="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-1">
        ${aulasDiarioHtml}
      </div>
    </div>

    <div class="space-y-2 pt-2 border-t border-slate-100">
      <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-700">
        <i class="fa-solid fa-bullhorn mr-1"></i>Avisos Escolares
      </h4>
      <div class="space-y-2">
        ${avisosHtml}
      </div>
    </div>
  `;
}


function selecionarCardFinanceiroPais(tipoCard, alunoId, valor) {
  const box = document.getElementById('pais-pagamento-info');
  if (!box) return;
  const aluno = appState.alunos.find(a => a.id === alunoId);
  const parcels = aluno ? garantirParcelasAnuais(aluno) : [];
  const pagas = parcels.filter(s => s === 'Pago').length;
  const abertas = parcels.filter(s => s !== 'Pago').length;
  const titulos = {
    anual: `Análise do Total Anual (12x) • ${formatBRL(valor)}`,
    pago: `Análise do Total Pago (${pagas}/12) • ${formatBRL(valor)}`,
    saldo: `Análise do Saldo a Pagar (${abertas}/12) • ${formatBRL(valor)}`
  };
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <strong class="text-emerald-950">${titulos[tipoCard] || 'Análise Financeira'}</strong>
        <p class="text-[11px] text-emerald-800 mt-0.5">Escolha Pix, Boleto ou Cartão diretamente no card ou abaixo para gerar o código/comprovante.</p>
      </div>
      <div class="flex gap-1.5">
        <button type="button" onclick="executarPagamentoNoCardPais('Pix', '${tipoCard}', '${alunoId}', ${valor})" class="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[11px] font-bold">Pix</button>
        <button type="button" onclick="executarPagamentoNoCardPais('Boleto', '${tipoCard}', '${alunoId}', ${valor})" class="px-2.5 py-1 rounded-lg bg-slate-800 text-white text-[11px] font-bold">Boleto</button>
        <button type="button" onclick="executarPagamentoNoCardPais('Cartão', '${tipoCard}', '${alunoId}', ${valor})" class="px-2.5 py-1 rounded-lg bg-blue-700 text-white text-[11px] font-bold">Cartão</button>
      </div>
    </div>
  `;
}

function executarPagamentoNoCardPais(metodo, tipoCard, alunoId, valor) {
  const box = document.getElementById('pais-pagamento-info');
  if (!box) return;
  box.classList.remove('hidden');
  const valorFmt = formatBRL(valor);
  const rotuloCard = tipoCard === 'anual' ? 'Total Anual' : (tipoCard === 'pago' ? 'Total Pago' : 'Saldo a Pagar');
  let detalheMetodo = '';
  if (metodo === 'Pix') {
    detalheMetodo = `<strong>Pix Copia e Cola (${rotuloCard} • ${valorFmt}):</strong> <code class="px-1.5 py-0.5 rounded bg-white border border-emerald-200 text-[11px]">00020126580014BR.GOV.BCB.PIX0136peniel-escolacrista-20275204000053039865802BR</code>`;
  } else if (metodo === 'Boleto') {
    detalheMetodo = `<strong>Linha Digitável (${rotuloCard} • ${valorFmt}):</strong> <code class="px-1.5 py-0.5 rounded bg-white border border-emerald-200 text-[11px]">23793.38128 60000.000003 00000.000406 1 90000000056000</code>`;
  } else {
    detalheMetodo = `<strong>Pagamento via Cartão (${rotuloCard} • ${valorFmt}):</strong> Link de pagamento seguro habilitado para crédito à vista, parcelado ou débito.`;
  }
  const botaoConfirmar = tipoCard !== 'pago' && valor > 0
    ? `<button type="button" onclick="confirmarPagamentoProximaParcelaPais('${alunoId}', '${metodo}')" class="mt-2 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold"><i class="fa-solid fa-check mr-1"></i>Registrar Comprovante / Baixar Próxima Parcela</button>`
    : `<span class="block mt-1 text-[11px] text-emerald-700">Comprovante disponível para consulta na secretaria.</span>`;
  box.innerHTML = `<div class="space-y-1"><p>${detalheMetodo}</p>${botaoConfirmar}</div>`;
}

function confirmarPagamentoProximaParcelaPais(alunoId, metodo) {
  const aluno = appState.alunos.find(a => a.id === alunoId);
  if (!aluno) return;
  const parcels = garantirParcelasAnuais(aluno);
  const idx = parcels.findIndex(s => s !== 'Pago');
  if (idx === -1) {
    showToast('Todas as parcelas já estão quitadas.', 'info');
    return;
  }
  parcels[idx] = 'Pago';
  aluno.statusFinanceiro = 'Pago';
  aluno.dataPagamento = new Date().toISOString().slice(0, 10);
  aluno.obsFinanceira = `Comprovante informado via Portal dos Pais (${metodo}) em ${new Date().toLocaleDateString('pt-BR')}.`;
  saveState();
  renderPortalPais();
  showToast(`Parcela ${MESES_ANO[idx]} marcada como Paga via ${metodo}!`, 'success');
}


function garantirRegistroMensalidade(aluno, mesIdx) {
  if (!aluno.registrosMensalidades || typeof aluno.registrosMensalidades !== 'object') {
    aluno.registrosMensalidades = {};
  }
  const anoLetivo = appState.escola?.anoLetivo || '2027';
  const diaVenc = String(appState.escola?.diaVencimento || 10).padStart(2, '0');
  const mesNum = String(mesIdx + 1).padStart(2, '0');
  const statusAtual = garantirParcelasAnuais(aluno)[mesIdx] || 'Pendente';
  if (!aluno.registrosMensalidades[mesIdx]) {
    aluno.registrosMensalidades[mesIdx] = {
      mes: MESES_ANO[mesIdx],
      ano: anoLetivo,
      vencimento: `${diaVenc}/${mesNum}/${anoLetivo}`,
      valorBase: Number(aluno.mensalidade || 560),
      desconto: Number(aluno.descontoMensal || 0),
      status: statusAtual,
      formaPagamento: statusAtual === 'Pago' ? (aluno.formaPagamento || 'PIX') : '',
      dataPagamento: statusAtual === 'Pago' ? (aluno.dataPagamento || '') : '',
      comprovante: '',
      observacao: aluno.obsFinanceira || ''
    };
  }
  return aluno.registrosMensalidades[mesIdx];
}

function abrirDetalheMesPais(alunoId, mesIdx) {
  const aluno = appState.alunos.find(a => a.id === alunoId);
  if (!aluno) return;
  const idx = Math.max(0, Math.min(11, Number(mesIdx) || 0));
  const anoLetivo = appState.escola?.anoLetivo || '2027';
  const parcelas = garantirParcelasAnuais(aluno);
  const statusMes = parcelas[idx] || 'Pendente';
  const reg = garantirRegistroMensalidade(aluno, idx);
  const liq = Math.max(0, Number(reg.valorBase ?? aluno.mensalidade ?? 560) - Number(reg.desconto ?? aluno.descontoMensal ?? 0));

  const box = document.getElementById('pais-pagamento-info');
  if (!box) return;
  box.classList.remove('hidden');

  const pixCode = `00020126580014BR.GOV.BCB.PIX0136peniel-escolacrista-20275204000053039865802BR${String(idx + 1).padStart(2, '0')}`;
  const linhaDigitavel = `23793.38128 60000.000003 00000.000406 1 ${anoLetivo}0000${String(idx + 1).padStart(2, '0')}56000`;

  box.innerHTML = `
    <div class="space-y-3">
      <div class="flex flex-wrap items-start justify-between gap-2 border-b border-emerald-200/80 pb-2">
        <div>
          <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-emerald-900">
            Registro & Pagamento • ${MESES_ANO[idx]}/${anoLetivo}
          </span>
          <h4 class="text-sm font-extrabold text-emerald-950 mt-1">${aluno.nome} — ${formatBRL(liq)}</h4>
          <p class="text-[11px] text-emerald-800">
            Status: <strong>${statusMes}</strong> • Vencimento: <strong>${reg.vencimento}</strong>
            ${reg.dataPagamento ? ` • Pago em: <strong>${reg.dataPagamento.split('-').reverse().join('/')}</strong>` : ''}
            ${reg.formaPagamento ? ` • Via: <strong>${reg.formaPagamento}</strong>` : ''}
          </p>
        </div>
        <button type="button" onclick="document.getElementById('pais-pagamento-info').classList.add('hidden')" class="text-emerald-700 hover:text-emerald-950 text-xs font-bold px-2 py-1 rounded-lg bg-white/80 border border-emerald-200">
          Fechar
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px]">
        <div class="p-2.5 rounded-xl bg-white border border-emerald-200/80 space-y-1">
          <strong class="text-emerald-950 block"><i class="fa-brands fa-pix mr-1"></i>PIX Copia e Cola</strong>
          <code class="block break-all text-[10px] text-slate-700 bg-slate-50 p-1.5 rounded border border-slate-200">${pixCode}</code>
        </div>
        <div class="p-2.5 rounded-xl bg-white border border-emerald-200/80 space-y-1">
          <strong class="text-emerald-950 block"><i class="fa-solid fa-barcode mr-1"></i>Boleto / Linha Digitável</strong>
          <code class="block break-all text-[10px] text-slate-700 bg-slate-50 p-1.5 rounded border border-slate-200">${linhaDigitavel}</code>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div>
          <label class="block text-[10px] font-bold uppercase text-emerald-900 mb-1">Forma de Pagamento</label>
          <select id="pais-mes-forma" class="w-full px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-semibold text-slate-800">
            <option value="PIX" ${reg.formaPagamento === 'PIX' ? 'selected' : ''}>PIX</option>
            <option value="Boleto" ${reg.formaPagamento === 'Boleto' ? 'selected' : ''}>Boleto Bancário</option>
            <option value="Cartão" ${reg.formaPagamento === 'Cartão' ? 'selected' : ''}>Cartão Crédito/Débito</option>
          </select>
        </div>
        <div class="sm:col-span-2">
          <label class="block text-[10px] font-bold uppercase text-emerald-900 mb-1">Comprovante / ID Transação / Obs.</label>
          <input id="pais-mes-comprovante" type="text" value="${(reg.comprovante || '').replace(/"/g, '&quot;')}" placeholder="Ex.: E2E / Comprovante PIX ou observação..." class="w-full px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs text-slate-800" />
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="registrarPagamentoMesPais('${aluno.id}', ${idx}, 'Pago')" class="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-extrabold flex items-center gap-1">
            <i class="fa-solid fa-circle-check"></i> Registrar Pagamento (${MESES_ANO[idx]})
          </button>
          <button type="button" onclick="registrarPagamentoMesPais('${aluno.id}', ${idx}, 'Pendente')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-amber-900 border border-amber-300 text-[11px] font-bold">
            Marcar Pendente
          </button>
        </div>
        ${reg.comprovante || reg.observacao ? `<span class="text-[10px] text-emerald-800 font-semibold">Registro: ${reg.comprovante || reg.observacao}</span>` : ''}
      </div>
    </div>
  `;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function registrarPagamentoMesPais(alunoId, mesIdx, novoStatus) {
  const aluno = appState.alunos.find(a => a.id === alunoId);
  if (!aluno) return;
  const idx = Math.max(0, Math.min(11, Number(mesIdx) || 0));
  const parcelas = garantirParcelasAnuais(aluno);
  const reg = garantirRegistroMensalidade(aluno, idx);
  const forma = document.getElementById('pais-mes-forma')?.value || 'PIX';
  const comp = (document.getElementById('pais-mes-comprovante')?.value || '').trim();
  const hoje = new Date().toISOString().slice(0, 10);

  parcelas[idx] = novoStatus;
  reg.status = novoStatus;
  reg.formaPagamento = forma;
  reg.comprovante = comp || (novoStatus === 'Pago' ? `Informado via Portal (${forma})` : '');
  reg.dataPagamento = novoStatus === 'Pago' ? (reg.dataPagamento || hoje) : '';
  reg.observacao = `${novoStatus} em ${new Date().toLocaleDateString('pt-BR')} via ${forma}${comp ? ` (${comp})` : ''}`;

  aluno.statusFinanceiro = parcelas.includes('Atrasado') ? 'Atrasado' : (novoStatus === 'Pago' ? 'Pago' : aluno.statusFinanceiro);
  if (novoStatus === 'Pago') {
    aluno.dataPagamento = hoje;
    aluno.formaPagamento = forma;
  }
  aluno.obsFinanceira = `${MESES_ANO[idx]}: ${reg.observacao}`;

  saveState();
  renderPortalPais();
  abrirDetalheMesPais(alunoId, idx);
  showToast(`${MESES_ANO[idx]} atualizado para ${novoStatus} (${forma})!`, 'success');
}

function abrirFormaPagamentoPais(metodo) {
  const box = document.getElementById('pais-pagamento-info');
  if (!box) return;
  box.classList.remove('hidden');
  if (metodo === 'Pix') {
    box.innerHTML = `<strong>Pix (Copia e Cola):</strong> 00020126580014BR.GOV.BCB.PIX0136peniel-escolacrista-20275204000053039865802BR <span class="block mt-1 text-[11px] text-emerald-700">Após o pagamento, a baixa é realizada automaticamente pela escola.</span>`;
  } else if (metodo === 'Boleto') {
    box.innerHTML = `<strong>Linha Digitável (Boleto):</strong> 23793.38128 60000.000003 00000.000406 1 90000000056000 <span class="block mt-1 text-[11px] text-emerald-700">Vencimento todo dia ${appState.escola?.diaVencimento || 10}.</span>`;
  } else {
    box.innerHTML = `<strong>Cartão de Crédito / Débito:</strong> Disponível na secretaria da escola ou via link seguro enviado pela equipe financeira.`;
  }
}

function enviarSolicitacaoPais(event) {
  event.preventDefault();
  const filho = getAlunosDoUsuario()[0];
  if (!filho) return;
  const tipo = document.getElementById('pais-sol-tipo')?.value || 'Saída de Emergência';
  const hora = document.getElementById('pais-sol-hora')?.value || new Date().toTimeString().slice(0, 5);
  const retirada = document.getElementById('pais-sol-retirada')?.value.trim();
  const motivo = document.getElementById('pais-sol-motivo')?.value.trim();
  const fileInput = document.getElementById('pais-sol-doc');
  const fileName = fileInput?.files?.[0] ? `Anexo: ${fileInput.files[0].name}` : '';

  if (!Array.isArray(appState.solicitacoesPais)) appState.solicitacoesPais = [];
  appState.solicitacoesPais.unshift({
    id: `SOL-${Date.now().toString().slice(-5)}`,
    data: new Date().toLocaleDateString('pt-BR'),
    hora,
    alunoId: filho.id,
    alunoNome: filho.nome,
    turma: filho.turma,
    tipo,
    responsavelRetirada: retirada,
    documento: fileName,
    motivo,
    status: 'Pendente'
  });
  saveState();
  document.getElementById('form-pais-solicitacao')?.reset();
  renderPortalPais();
  showToast(`${tipo} enviada! O professor da turma e a escola foram notificados.`, 'success');
}

function assinarContratoDigitalPais(alunoId) {
  const nome = document.getElementById('pais-ass-nome')?.value.trim();
  const aceite = document.getElementById('pais-ass-aceite')?.checked;
  if (!nome || !aceite) {
    showToast('Preencha seu nome completo e marque o aceite dos termos.', 'warning');
    return;
  }
  if (!appState.assinaturasDigitais) appState.assinaturasDigitais = {};
  const hash = 'PENIEL-' + Math.random().toString(36).substring(2, 10).toUpperCase() + '-2027';
  appState.assinaturasDigitais[alunoId] = {
    responsavel: nome,
    dataHora: new Date().toLocaleString('pt-BR'),
    hash
  };
  saveState();
  renderPortalPais();
  showToast('Contrato 2027 e rematrícula assinados digitalmente!', 'success');
}

function getRoleConfig() {
  const key = appState.sessao?.perfil || 'gestao';
  return ROLE_CONFIGS[key] || ROLE_CONFIGS.gestao;
}

function getMediaAprovacao() { const val = Number(appState.escola?.mediaAprovacao); return Number.isFinite(val) ? val : 6.0; }
function getMetaFrequencia() { const val = Number(appState.escola?.metaFrequencia); return Number.isFinite(val) ? val : 75; }

function garantirParcelasAnuais(aluno) {
  if (!Array.isArray(aluno.parcelasAnuais) || aluno.parcelasAnuais.length !== 12) {
    const baseStatus = aluno.statusFinanceiro || 'Pendente';
    aluno.parcelasAnuais = MESES_ANO.map((_, idx) => idx < 3 ? (baseStatus === 'Atrasado' ? 'Atrasado' : 'Pago') : (idx === 3 ? baseStatus : 'Pendente'));
  }
  return aluno.parcelasAnuais;
}

function valorLiquidoParcela(aluno) {
  return Math.max(0, Number(((Number(aluno.mensalidade) || 0) - (Number(aluno.descontoMensal) || 0)).toFixed(2)));
}

function sanitizeUsuariosParaStorage(usuarios = []) {
  return (usuarios || []).map(({ senha, ...resto }) => {
    if (window.PENIEL_ALLOW_LOCAL_FALLBACK && resto.senhaHash) {
      return resto;
    }
    const { senhaHash, ...semHash } = resto;
    return semHash;
  });
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = JSON.parse(JSON.stringify(DEFAULT_STATE));
      seeded.usuarios = sanitizeUsuariosParaStorage(seeded.usuarios);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return {
      ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
      ...parsed,
      sessao: { ...DEFAULT_STATE.sessao, ...(parsed.sessao || {}) },
      escola: { ...DEFAULT_STATE.escola, ...(parsed.escola || {}) },
      usuarios: sanitizeUsuariosParaStorage(Array.isArray(parsed.usuarios) && parsed.usuarios.length ? parsed.usuarios : JSON.parse(JSON.stringify(DEFAULT_STATE.usuarios))),
      portariaRegistros: Array.isArray(parsed.portariaRegistros) ? parsed.portariaRegistros : []
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

function saveState() {
  try {
    const stateParaSalvar = {
      ...appState,
      usuarios: sanitizeUsuariosParaStorage(appState.usuarios)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateParaSalvar));
  } catch (e) {
    showToast('Erro ao salvar localmente.', 'warning');
  }
}

function resetDemoData() {
  if (!getRoleConfig().canManageSettings) { showToast('Apenas Gestão pode restaurar dados padrão.', 'warning'); return; }
  if (!confirm('Restaurar os dados padrão substituirá todos os alunos, turmas e registros locais atuais. Deseja continuar?')) return;
  const sessaoAtual = { ...appState.sessao, autenticado: true };
  appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
  appState.sessao = sessaoAtual;
  saveState();
  populateSelects();
  renderAll();
  carregarConfiguracoes();
  showToast('Dados padrão restaurados!', 'success');
}

function formatBRL(v) { return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }

function calcMediaDisciplina(nObj = {}) {
  const base = ((Number(nObj.av1) || 0) * 0.4) + ((Number(nObj.av2) || 0) * 0.4) + ((Number(nObj.trab) || 0) * 0.2);
  const rec = Number(nObj.rec) || 0;
  const corte = getMediaAprovacao();
  if (rec > 0 && base < corte) return Number(((base + rec) / 2).toFixed(1));
  return Number(base.toFixed(1));
}

function calcMediaGeralAluno(aluno) {
  const discs = Object.values(aluno.notas || {});
  if (!discs.length) return 0;
  return Number((discs.reduce((acc, d) => acc + calcMediaDisciplina(d), 0) / discs.length).toFixed(1));
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  const colors = { success: 'bg-emeraldBrand-dark text-white', warning: 'bg-amber-600 text-white', info: 'bg-slate-800 text-white' };
  toast.className = `pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2 fade-in ${colors[type] || colors.success}`;
  toast.innerHTML = `<i class="fa-solid fa-circle-info"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 250); }, 2800);
}

/* LOGIN & SESSÃO */
/* AUTENTICAÇÃO & SINCRONIZAÇÃO POR CPF (LGPD / MVP + SUPABASE READY) */
function normalizarCpf(cpf) {
  return String(cpf || '').replace(/\D/g, '').slice(0, 11);
}

function validarCpfBasico(cpf) {
  const digits = normalizarCpf(cpf);
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
  let soma = 0;
  for (let i = 0; i < 9; i++) soma += Number(digits[i]) * (10 - i);
  let dv1 = (soma * 10) % 11;
  if (dv1 === 10) dv1 = 0;
  if (dv1 !== Number(digits[9])) return false;
  soma = 0;
  for (let i = 0; i < 10; i++) soma += Number(digits[i]) * (11 - i);
  let dv2 = (soma * 10) % 11;
  if (dv2 === 10) dv2 = 0;
  return dv2 === Number(digits[10]);
}

function cpfParaEmailTecnico(cpf) {
  const digits = normalizarCpf(cpf);
  return digits ? `${digits}@cpf.peniel.local` : '';
}
window.cpfParaEmailTecnico = cpfParaEmailTecnico;

function filtrarAlunosPorResponsavelCpf(registros, cpfLogin) {
  const alvo = normalizarCpf(cpfLogin);
  if (!alvo) return [];
  return (registros || []).filter((item) => {
    const c1 = normalizarCpf(item?.responsavel_cpf ?? item?.contratante1?.cpf ?? '');
    const c2 = normalizarCpf(item?.contratante2?.cpf ?? '');
    return c1 === alvo || c2 === alvo;
  });
}

function sincronizarResponsavelCpfNoCadastro(aluno, senhaInicialRaw = '', exigirPrimeiroAcesso = false) {
  if (!aluno) return null;
  const cpfLimpo = normalizarCpf(aluno.contratante1?.cpf || aluno.responsavel_cpf || '');
  if (!cpfLimpo) return null;
  aluno.responsavel_cpf = cpfLimpo;
  if (!Array.isArray(appState.usuarios)) appState.usuarios = [];

  let conta = appState.usuarios.find(u => u.perfil === 'pais' && normalizarCpf(u.cpf) === cpfLimpo);
  const nomeResp = (aluno.contratante1?.nome || `Responsável (${aluno.nome})`).trim();
  const emailTecnico = cpfParaEmailTecnico(cpfLimpo);

  if (!conta) {
    const senhaFinal = (senhaInicialRaw || '').trim() || `Peniel@${cpfLimpo.slice(-4)}`;
    conta = {
      id: `USR-CPF-${cpfLimpo}`,
      nome: `${nomeResp} (Resp. ${aluno.nome})`,
      login: emailTecnico,
      email_tecnico: emailTecnico,
      cpf: cpfLimpo,
      responsavel_cpf: cpfLimpo,
      senha: senhaFinal,
      perfil: 'pais',
      role: 'pais_responsaveis',
      origem: 'memoria',
      primeiro_acesso_pendente: exigirPrimeiroAcesso || !(senhaInicialRaw || '').trim(),
      alunosVinculadosIds: [aluno.id],
      ativo: true
    };
    appState.usuarios.push(conta);
  } else {
    conta.nome = `${nomeResp} (Resp. ${aluno.nome})`;
    conta.email_tecnico = conta.email_tecnico || emailTecnico;
    conta.responsavel_cpf = cpfLimpo;
    conta.role = 'pais_responsaveis';
    conta.alunosVinculadosIds = Array.from(new Set([...(conta.alunosVinculadosIds || []), aluno.id]));
    if ((senhaInicialRaw || '').trim()) {
      conta.senha = senhaInicialRaw.trim();
      conta.primeiro_acesso_pendente = false;
    }
  }

  if (!Array.isArray(appState.vinculosResponsaveis2027)) appState.vinculosResponsaveis2027 = [];
  const chave = `${cpfLimpo}__${String(aluno.nome || '').trim().toLowerCase()}`;
  const idxV = appState.vinculosResponsaveis2027.findIndex(v => `${normalizarCpf(v.responsavel_cpf)}__${String(v.aluno_nome || '').trim().toLowerCase()}` === chave);
  const vinculoObj = {
    responsavel_cpf: cpfLimpo,
    aluno_id: aluno.id,
    aluno_nome: aluno.nome,
    turma: aluno.turma,
    email_tecnico: emailTecnico,
    atualizado_em: new Date().toISOString()
  };
  if (idxV !== -1) appState.vinculosResponsaveis2027[idxV] = vinculoObj;
  else appState.vinculosResponsaveis2027.push(vinculoObj);

  return conta;
}

window.PENIEL_ALLOW_LOCAL_FALLBACK = false;
let _sessaoRedirecionada = false;

function mostrarAlertaLogin(mensagem) {
  const erroEl = document.getElementById('login-erro');
  if (!erroEl) return;
  if (!mensagem) {
    erroEl.textContent = '';
    erroEl.classList.add('hidden');
    return;
  }
  erroEl.textContent = mensagem;
  erroEl.classList.remove('hidden');
}

function encontrarUsuarioLocal(identificadorRaw, digitos) {
  const idLower = String(identificadorRaw || '').toLowerCase();
  const idCpf = digitos || normalizarCpf(identificadorRaw);
  const listaUsuarios = Array.isArray(appState.usuarios) ? appState.usuarios : [];
  return listaUsuarios.find(u => {
    if (!u.ativo) return false;
    const bateLogin = String(u.login || '').toLowerCase() === idLower || (idCpf.length === 11 && cpfParaEmailTecnico(u.cpf) === idLower);
    const bateCpf = idCpf.length === 11 && normalizarCpf(u.cpf) === idCpf;
    return bateLogin || bateCpf;
  }) || null;
}

function aplicarSessaoLocal(usuario) {
  if (!usuario) return;
  mostrarAlertaLogin('');
  const cpfNormLogin = normalizarCpf(usuario.cpf);
  appState.sessao = {
    autenticado: true,
    id: usuario.id,
    usuario: usuario.nome,
    login: usuario.login,
    email_tecnico: usuario.email_tecnico || (cpfNormLogin.length === 11 ? cpfParaEmailTecnico(cpfNormLogin) : ''),
    cpf: cpfNormLogin,
    perfil: usuario.perfil,
    role: usuario.perfil === 'pais' ? 'pais_responsaveis' : usuario.perfil,
    origem: usuario.origem || 'memoria',
    primeiro_acesso_pendente: !!usuario.primeiro_acesso_pendente,
    turmasAtribuidas: usuario.turmasAtribuidas || [],
    disciplinasAtribuidas: usuario.disciplinasAtribuidas || [],
    alunosVinculadosIds: usuario.alunosVinculadosIds || []
  };
  saveState();
  if (!_sessaoRedirecionada) {
    _sessaoRedirecionada = true;
    ativarSessaoNoApp();
  }
  showToast(`Bem-vindo(a), ${usuario.nome}!`, 'success');
}

async function sincronizarSessaoSupabase(authData) {
  const user = authData?.user;
  if (!user) return;
  mostrarAlertaLogin('');

  let perfilRemoto = null;
  if (window.PenielCloud && typeof window.PenielCloud.buscarPerfil === 'function') {
    try {
      perfilRemoto = await window.PenielCloud.buscarPerfil(user.id);
    } catch (err) {
      console.warn('Não foi possível carregar perfil remoto:', err);
    }
  }

  const meta = user.user_metadata || {};
  const email = user.email || '';
  const cpfNorm = normalizarCpf(perfilRemoto?.cpf || meta.cpf || '');
  const perfil = perfilRemoto?.perfil || meta.perfil || (cpfNorm.length === 11 ? 'pais' : 'gestao');
  const nome = perfilRemoto?.nome || meta.nome || email || 'Usuário Peniel';

  appState.sessao = {
    autenticado: true,
    id: perfilRemoto?.id || user.id,
    auth_user_id: user.id,
    usuario: nome,
    login: email,
    email_tecnico: email,
    cpf: cpfNorm,
    perfil,
    role: perfil === 'pais' ? 'pais_responsaveis' : perfil,
    origem: 'supabase',
    primeiro_acesso_pendente: !!perfilRemoto?.primeiro_acesso_pendente,
    turmasAtribuidas: perfilRemoto?.turmas_atribuidas || meta.turmasAtribuidas || [],
    disciplinasAtribuidas: perfilRemoto?.disciplinas_atribuidas || meta.disciplinasAtribuidas || [],
    alunosVinculadosIds: perfilRemoto?.alunos_vinculados_ids || meta.alunosVinculadosIds || []
  };

  saveState();
  if (!_sessaoRedirecionada) {
    _sessaoRedirecionada = true;
    ativarSessaoNoApp();
  }
  showToast(`Bem-vindo(a), ${nome}!`, 'success');
}

window.SUPABASE_URL = window.PENIEL_SUPABASE_URL || 'https://fxjdmhrlujiajkouduhg.supabase.co';
window.SUPABASE_ANON_KEY = window.PENIEL_SUPABASE_ANON_KEY || 'sb_publishable_EANH7zIXleZ3G18S6z7KFw_26oySNP9';
window.PENIEL_ALLOW_LOCAL_FALLBACK = true;

// Hash SHA-256 para fallback local (nunca grava senha em texto puro)
async function hashSenhaLocal(texto) {
  if (!texto) return '';
  const data = new TextEncoder().encode(String(texto));
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}
window.hashSenhaLocal = hashSenhaLocal;

// Instância única global do Supabase Client
window.sbClient = window.sbClient || (
  window.supabase?.createClient && window.SUPABASE_URL && window.SUPABASE_ANON_KEY
    ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
      })
    : null
);

window.getSupabaseClient = async function getSupabaseClient() {
  if (window.sbClient) return window.sbClient;
  if (!window.supabase?.createClient || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) return null;
  window.sbClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
  });
  return window.sbClient;
};

// Dicionário único de tabelas (elimina conflito presencas vs presencas_registros)
const TABLE_MAP = {
  escolas: 'escolas',
  turmas: 'turmas',
  alunos: 'alunos',
  aulasTimeline: 'timeline_aulas',
  portariaRegistros: 'portaria_movimentacoes',
  presencas: 'presencas_registros',
  contratosSalvos: 'contratos_2027',
  mensalidades: 'mensalidades_parcelas',
  notas: 'notas_disciplinas',
  comunicados: 'aluno_comunicados_pessoais',
  solicitacoes: 'aluno_solicitacoes',
  mensagens: 'mensagens'
};
window.TABLE_MAP = TABLE_MAP;

// Upload de foto de aula para o bucket privado 'aulas-fotos' (remove Base64 do localStorage)
async function uploadFotoAula(fileOrDataUrl, chavePresenca) {
  const client = await window.getSupabaseClient();
  if (!client?.storage) return fileOrDataUrl;
  let file = fileOrDataUrl;
  if (typeof fileOrDataUrl === 'string' && fileOrDataUrl.startsWith('data:')) {
    const res = await fetch(fileOrDataUrl);
    const blob = await res.blob();
    const ext = (blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
    file = new File([blob], `aula_${Date.now()}.${ext}`, { type: blob.type || 'image/jpeg' });
  } else if (typeof fileOrDataUrl === 'string') {
    return fileOrDataUrl; // já é storage_path
  }
  const ext = (file.name && file.name.includes('.') ? file.name.split('.').pop() : 'jpg') || 'jpg';
  const filePath = `${chavePresenca}/${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const { error } = await client.storage.from('aulas-fotos').upload(filePath, file, { upsert: false });
  if (error) throw error;
  return filePath;
}
window.uploadFotoAula = uploadFotoAula;

async function fazerLogin(emailOuCpf, senha) {
  const client = await window.getSupabaseClient();
  if (!client) {
    return { ok: false, error: "cliente supabase indisponivel" };
  }

  try {
    const raw = String(emailOuCpf || "").trim();
    const email = raw.includes("@")
      ? raw
      : cpfParaEmailTecnico(raw);

    const { data, error } = await client.auth.signInWithPassword({
      email,
      password: senha,
    });

    if (error) {
      return { ok: false, error: error.message || "Falha na autenticação" };
    }
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err?.message || "Erro inesperado no login" };
  }
}
window.__supabaseReady = window.__supabaseReady || Promise.resolve(window.getSupabaseClient?.());
window.penielCloudReady = window.__supabaseReady;
window.PenielCloud = Object.assign({}, window.PenielCloud || {}, {
  async buscarPerfil(userId) {
    const client = await window.getSupabaseClient();
    if (!client || !userId) return null;
    try {
      const { data, error } = await client
        .from("usuarios_perfil")
        .select("*")
        .eq("auth_user_id", userId)
        .maybeSingle();
      if (error) return null;
      return data;
    } catch (_) {
      return null;
    }
  },
  async loginEmail(email, password) {
    const res = await fazerLogin(email, password);
    return res.ok ? { data: res.data, error: null } : { data: null, error: { message: res.error } };
  },
  async loginCpf(cpf, password) {
    const res = await fazerLogin(cpfParaEmailTecnico(cpf), password);
    return res.ok ? { data: res.data, error: null } : { data: null, error: { message: res.error } };
  }
});

async function realizarLoginUnificado(event) {
  event.preventDefault();

  const identificadorRaw = document.getElementById('login-identificador')?.value.trim() || '';
  const senha = document.getElementById('login-senha')?.value || '';
  const btnSubmit = event.currentTarget?.querySelector('button[type="submit"]');

  if (!identificadorRaw || !senha) {
    mostrarAlertaLogin('Preencha e-mail/login ou CPF e senha.');
    return;
  }

  const digitos = identificadorRaw.replace(/\D/g, '');
  const isCpf = digitos.length === 11 && !identificadorRaw.includes('@');

  try {
    if (btnSubmit) btnSubmit.disabled = true;

    // Aguarda inicialização do módulo Supabase se existir Promise exposta
    if (window.penielCloudReady && typeof window.penielCloudReady.then === 'function') {
      try {
        await window.penielCloudReady;
      } catch (e) {
        console.warn('Falha ao aguardar penielCloudReady:', e);
      }
    }

    // 1. Tentativa principal via Supabase Auth
    if (window.PenielCloud) {
      const authResult = isCpf
        ? await window.PenielCloud.loginCpf(digitos, senha)
        : await window.PenielCloud.loginEmail(identificadorRaw, senha);

      if (!authResult?.error && authResult?.data?.user) {
        await sincronizarSessaoSupabase(authResult.data);
        return;
      }

      // Se o erro for credencial inválida no Auth, não mascarar silenciosamente
      // a menos que a flag explícita de fallback MVP esteja ativa.
      if (!window.PENIEL_ALLOW_LOCAL_FALLBACK) {
        mostrarAlertaLogin(authResult?.error?.message || 'Credenciais inválidas.');
        return;
      }
    }

    // 2. Fallback local (apenas transição/MVP quando flag habilitada)
    if (!window.PENIEL_ALLOW_LOCAL_FALLBACK) {
      mostrarAlertaLogin('Serviço de autenticação indisponível no momento.');
      return;
    }

    const usuarioLocal = encontrarUsuarioLocal(identificadorRaw, digitos);
    if (!usuarioLocal || usuarioLocal.senha !== senha) {
      mostrarAlertaLogin('Usuário ou senha inválidos.');
      return;
    }

    aplicarSessaoLocal(usuarioLocal);
  } catch (err) {
    console.error('Erro inesperado no login:', err);
    mostrarAlertaLogin('Erro ao autenticar. Tente novamente.');
  } finally {
    if (btnSubmit) btnSubmit.disabled = false;
  }
}

function aplicarDirecionamentoPorPerfil(perfil) {
  applyRoleAccess();
  populateSelects();

  const abaInicialPorPerfil = {
    gestao: 'dashboard',
    socio_fin_ped: 'dashboard',
    socio_financeiro: 'financeiro',
    socio_pedagogico: 'pedagogico',
    secretaria: 'secretaria',
    professor: 'pedagogico',
    portaria: 'portaria',
    pais: 'dashboard'
  };

  const abaDestino = abaInicialPorPerfil[perfil] || 'dashboard';
  switchTab(abaDestino);
}

async function fazerLogout() {
  try {
    if (window.PenielCloud && typeof window.PenielCloud.logout === 'function') {
      await window.PenielCloud.logout();
    }
  } catch (err) {
    console.warn('Erro ao encerrar sessão no Supabase:', err);
  }
  appState.sessao.autenticado = false;
  saveState();
  document.getElementById('app-shell')?.classList.add('hidden');
  document.getElementById('login-screen')?.classList.remove('hidden');
  const idInput = document.getElementById('login-identificador');
  const senhaInput = document.getElementById('login-senha');
  if (idInput) idInput.value = '';
  if (senhaInput) senhaInput.value = '';
  document.getElementById('login-erro')?.classList.add('hidden');
  showToast('Sessão encerrada.', 'info');
}

function ativarSessaoNoApp() {
  document.getElementById('login-screen')?.classList.add('hidden');
  document.getElementById('app-shell')?.classList.remove('hidden');
  aplicarDirecionamentoPorPerfil(appState.sessao?.perfil || 'gestao');
}

function changeActiveRole(roleKey) {
  if (!ROLE_CONFIGS[roleKey]) return;
  const usuarioCorrespondente = (appState.usuarios || []).find(u => u.ativo && u.perfil === roleKey);
  appState.sessao.perfil = roleKey;
  if (usuarioCorrespondente) {
    appState.sessao.id = usuarioCorrespondente.id;
    appState.sessao.usuario = usuarioCorrespondente.nome;
    appState.sessao.login = usuarioCorrespondente.login;
    appState.sessao.cpf = normalizarCpf(usuarioCorrespondente.cpf);
    appState.sessao.turmasAtribuidas = usuarioCorrespondente.turmasAtribuidas || [];
    appState.sessao.disciplinasAtribuidas = usuarioCorrespondente.disciplinasAtribuidas || [];
    appState.sessao.alunosVinculadosIds = usuarioCorrespondente.alunosVinculadosIds || [];
  } else {
    appState.sessao.usuario = ROLE_CONFIGS[roleKey].label;
  }
  saveState();
  applyRoleAccess();
  populateSelects();
  const cfg = getRoleConfig();
  const currentTabBtn = document.querySelector('.nav-btn.bg-emeraldBrand');
  const currentTab = currentTabBtn ? currentTabBtn.dataset.nav : 'dashboard';
  if (!cfg.tabs.includes(currentTab)) {
    switchTab('dashboard');
  } else {
    renderAll();
  }
  showToast(`Perfil alterado para: ${cfg.label}`, 'info');
}

function applyRoleAccess() {
  const cfg = getRoleConfig();
  const isResponsavel = cfg.key === 'responsavel';
  const navButtons = document.querySelectorAll('.nav-btn');

  navButtons.forEach(btn => {
    const tab = btn.dataset.nav;
    if (cfg.tabs && cfg.tabs.includes(tab)) {
      btn.classList.remove('hidden');
    } else {
      btn.classList.add('hidden');
    }
  });

  // Atualiza rótulo/indicador do perfil se existir no topo
  const roleLabelEl = document.getElementById('active-role-label');
  if (roleLabelEl) roleLabelEl.textContent = cfg.label;

  const userNameEl = document.getElementById('active-user-name');
  if (userNameEl) userNameEl.textContent = appState.sessao.usuario || cfg.label;

  // Oculta botões de edição/criação para perfis somente leitura (se houver classe padrão)
  document.querySelectorAll('.admin-only').forEach(el => {
    if (isResponsavel) el.classList.add('hidden');
    else el.classList.remove('hidden');
  });
}

function populateSelects() {
  const turmas = (appState.turmas || []).filter(t => t && (t.nome || t.id));
  const alunos = (appState.alunos || []).filter(a => a && a.nome);

  // 1. TODOS os selects de TURMA (Secretaria, Pedagógico, Presença, Financeiro)
  const selectIdsTurma = [
    'aluno-turma',
    'filter-turma-secretaria',
    'filtro-turma',
    'select-turma',
    'ped-turma-select',
    'pres-turma-select',
    'plano-anual-turma'
  ];

  selectIdsTurma.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    const valorAtual = el.value;
    el.innerHTML = '';

    const usaOpcaoTodas = id.startsWith('filter-') || id.startsWith('filtro-') || id === 'plano-anual-turma';
    if (usaOpcaoTodas) {
      const optTodas = document.createElement('option');
      optTodas.value = 'ALL';
      optTodas.textContent = 'Todas as Turmas';
      el.appendChild(optTodas);
    }

    turmas.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.nome || t.id;
      opt.textContent = t.nome + (t.turno ? ` (${t.turno})` : '');
      el.appendChild(opt);
    });

    if (valorAtual && Array.from(el.options).some(o => o.value === valorAtual)) {
      el.value = valorAtual;
    }
  });

  // 2. TODOS os selects de ALUNO (Pareceres, Contratos, Portaria)
  const selectIdsAluno = [
    'parecer-aluno-select',
    'contrato-aluno-select',
    'port-aluno-select'
  ];

  selectIdsAluno.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    const valorAtual = el.value;
    el.innerHTML = '';

    if (!alunos.length) {
      const optVazio = document.createElement('option');
      optVazio.value = '';
      optVazio.textContent = 'Nenhum aluno cadastrado';
      el.appendChild(optVazio);
      return;
    }

    alunos.forEach(a => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = `${a.nome}${a.turma ? ` • ${a.turma}` : ''}`;
      el.appendChild(opt);
    });

    if (valorAtual && Array.from(el.options).some(o => o.value === valorAtual)) {
      el.value = valorAtual;
    }
  });
}

function switchTab(tabName) {
  const cfg = getRoleConfig();
  const alvo = (cfg.tabs && cfg.tabs.includes(tabName)) ? tabName : (cfg.tabs?.[0] || 'dashboard');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const ativo = btn.dataset.nav === alvo;
    btn.classList.toggle('bg-emeraldBrand', ativo);
    btn.classList.toggle('text-white', ativo);
    btn.classList.toggle('text-slate-600', !ativo);
  });

  document.querySelectorAll('.tab-content').forEach(sec => {
    sec.classList.add('hidden');
  });

  const secAlvo = document.getElementById(`tab-${alvo}`);
  if (secAlvo) {
    secAlvo.classList.remove('hidden');
  }

  if (window.innerWidth < 1024 && typeof toggleSidebar === 'function') {
    toggleSidebar(false);
  }

  if (alvo === 'dashboard' && typeof renderDashboard === 'function') {
    renderDashboard();
  } else if (alvo === 'secretaria' && typeof renderSecretaria === 'function') {
    renderSecretaria();
  } else if (alvo === 'pedagogico' && typeof switchPedagogicoSubtab === 'function') {
    switchPedagogicoSubtab('notas');
  } else if (alvo === 'financeiro' && typeof switchFinanceiroSubtab === 'function') {
    switchFinanceiroSubtab('mensalidades');
  } else if (typeof renderAll === 'function') {
    renderAll();
  }
}

/* =========================================================
   MÓDULO SECRETARIA: ALUNOS & MATRÍCULAS (+ aluno-resp-email)
   ========================================================= */

function switchSecretariaSubtab(subtab) {
  const btnAlunos = document.getElementById('subtab-btn-alunos');
  const btnTurmas = document.getElementById('subtab-btn-turmas');
  const secAlunos = document.getElementById('sec-subtab-alunos');
  const secTurmas = document.getElementById('sec-subtab-turmas');

  const isAlunos = subtab !== 'turmas';
  if (!isAlunos && typeof renderTurmas === 'function') renderTurmas();
  if (secAlunos) secAlunos.classList.toggle('hidden', !isAlunos);
  if (secTurmas) secTurmas.classList.toggle('hidden', isAlunos);

  if (btnAlunos) {
    btnAlunos.classList.toggle('bg-emeraldBrand', isAlunos);
    btnAlunos.classList.toggle('text-white', isAlunos);
    btnAlunos.classList.toggle('text-slate-600', !isAlunos);
  }
  if (btnTurmas) {
    btnTurmas.classList.toggle('bg-emeraldBrand', !isAlunos);
    btnTurmas.classList.toggle('text-white', !isAlunos);
    btnTurmas.classList.toggle('text-slate-600', isAlunos);
  }
}

function renderSecretaria() {
  const tbody = document.getElementById('tabela-alunos-body');
  const contador = document.getElementById('sec-contador-alunos');
  if (!tbody) return;

  const busca = (document.getElementById('filter-busca-secretaria')?.value || '').trim().toLowerCase();
  const filtroTurma = document.getElementById('filter-turma-secretaria')?.value || 'ALL';
  const filtroStatus = document.getElementById('filter-status-secretaria')?.value || 'ALL';

  const lista = (appState.alunos || []).filter(a => {
    const bateBusca = !busca ||
      String(a.nome || '').toLowerCase().includes(busca) ||
      String(a.matricula || '').toLowerCase().includes(busca) ||
      String(a.contratante1?.nome || '').toLowerCase().includes(busca) ||
      String(a.contratante1?.email || '').toLowerCase().includes(busca);
    const bateTurma = filtroTurma === 'ALL' || a.turma === filtroTurma;
    const bateStatus = filtroStatus === 'ALL' || a.status === filtroStatus;
    return bateBusca && bateTurma && bateStatus;
  });

  if (contador) contador.textContent = `${lista.length} registro(s)`;

  if (!lista.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-8 text-center text-xs text-slate-500">Nenhum aluno encontrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = lista.map(a => {
    const st = MATRICULA_STATUS_MAP[a.status] || MATRICULA_STATUS_MAP['Ativo'];
    const emailResp = a.contratante1?.email || a.email || '';
    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4">
          <div class="font-bold text-slate-900">${a.nome}</div>
          <div class="text-[11px] text-slate-500">Mat: ${a.matricula || '—'}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-semibold text-slate-800">${a.turma || '—'}</div>
          <div class="text-[11px] text-slate-500">${a.turno || '—'}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-semibold text-slate-800">${a.contratante1?.nome || '—'}</div>
          <div class="text-[11px] text-slate-500">${emailResp || a.contratante1?.cpf || '—'}</div>
        </td>
        <td class="py-3 px-4 font-semibold text-slate-800">${formatBRL(valorLiquidoParcela(a))}</td>
        <td class="py-3 px-4">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${st.badge}">
            <span class="w-1.5 h-1.5 rounded-full ${st.dot}"></span>${a.status || 'Ativo'}
          </span>
        </td>
        <td class="py-3 px-4 text-right space-x-1.5">
          <button type="button" onclick="openAlunoModal('${a.id}')" class="px-2.5 py-1 rounded-lg bg-emeraldBrand-light text-emeraldBrand-dark text-xs font-bold hover:bg-emeraldBrand hover:text-white transition">Editar</button>
          <button type="button" onclick="excluirAluno('${a.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-600 hover:text-white transition">Excluir</button>
        </td>
      </tr>
    `;
  }).join('');
}

function openAlunoModal(alunoId = null) {
  const modal = document.getElementById('modal-aluno');
  const titulo = document.getElementById('modal-aluno-titulo');
  const form = document.getElementById('form-aluno');
  if (!modal) return;

  populateSelects();
  if (form) form.reset();

  const elId = document.getElementById('aluno-id');
  const elRespEmail = document.getElementById('aluno-resp-email');

  if (!alunoId) {
    if (elId) elId.value = '';
    if (titulo) titulo.textContent = 'Nova Matrícula de Estudante';
    const elMens = document.getElementById('aluno-mensalidade');
    if (elMens) elMens.value = String(appState.escola?.mensalidadePadrao || 560);
    if (elRespEmail) elRespEmail.value = '';
  } else {
    const a = (appState.alunos || []).find(item => item.id === alunoId);
    if (!a) return;
    if (elId) elId.value = a.id;
    if (titulo) titulo.textContent = `Editar Matrícula • ${a.nome}`;

    document.getElementById('aluno-nome').value = a.nome || '';
    document.getElementById('aluno-matricula').value = a.matricula || '';
    document.getElementById('aluno-nasc').value = a.nascimento || '';
    document.getElementById('aluno-turma').value = a.turma || '';
    document.getElementById('aluno-turno').value = a.turno || 'Manhã';
    document.getElementById('aluno-status').value = a.status || 'Ativo';
    document.getElementById('aluno-mensalidade').value = a.mensalidade ?? 560;
    document.getElementById('aluno-saude').value = a.saude || '';
    document.getElementById('aluno-obs').value = a.obs || '';

    document.getElementById('c1-nome').value = a.contratante1?.nome || '';
    document.getElementById('c1-cpf').value = a.contratante1?.cpf || '';
    document.getElementById('c1-telefone').value = a.contratante1?.telefone || '';
    document.getElementById('c1-nacionalidade').value = a.contratante1?.nacionalidade || 'Brasileiro(a)';
    document.getElementById('c1-profissao').value = a.contratante1?.profissao || '';
    document.getElementById('c1-endereco').value = a.contratante1?.endereco || '';
    if (elRespEmail) elRespEmail.value = a.contratante1?.email || a.email || '';

    document.getElementById('c2-nome').value = a.contratante2?.nome || '';
    document.getElementById('c2-cpf').value = a.contratante2?.cpf || '';
    document.getElementById('c2-telefone').value = a.contratante2?.telefone || '';
  }

  modal.classList.remove('hidden');
}

function closeAlunoModal() {
  document.getElementById('modal-aluno')?.classList.add('hidden');
}

async function salvarAluno(event) {
  event.preventDefault();

  const idEdit = document.getElementById('aluno-id')?.value || '';
  const cpfC1Limpo = normalizarCpf(document.getElementById('c1-cpf')?.value || '');
  const respEmail = document.getElementById('aluno-resp-email')?.value.trim() || '';
  const senhaPortal = document.getElementById('c1-senha-portal')?.value || '';
  const exigirTroca = !!document.getElementById('c1-exigir-troca-senha')?.checked;

  const dados = {
    nome: document.getElementById('aluno-nome')?.value.trim() || '',
    matricula: document.getElementById('aluno-matricula')?.value.trim() || `2027-${String(Date.now()).slice(-3)}`,
    nascimento: document.getElementById('aluno-nasc')?.value || '',
    turma: document.getElementById('aluno-turma')?.value || '',
    turno: document.getElementById('aluno-turno')?.value || 'Manhã',
    status: document.getElementById('aluno-status')?.value || 'Ativo',
    mensalidade: Number(document.getElementById('aluno-mensalidade')?.value) || 560,
    saude: document.getElementById('aluno-saude')?.value.trim() || '',
    obs: document.getElementById('aluno-obs')?.value.trim() || '',
    responsavel_cpf: cpfC1Limpo,
    email: respEmail,
    contratante1: {
      nome: document.getElementById('c1-nome')?.value.trim() || '',
      cpf: cpfC1Limpo,
      email: respEmail,
      telefone: document.getElementById('c1-telefone')?.value.trim() || '',
      nacionalidade: document.getElementById('c1-nacionalidade')?.value.trim() || 'Brasileiro(a)',
      profissao: document.getElementById('c1-profissao')?.value.trim() || '',
      endereco: document.getElementById('c1-endereco')?.value.trim() || ''
    },
    contratante2: {
      nome: document.getElementById('c2-nome')?.value.trim() || '',
      cpf: normalizarCpf(document.getElementById('c2-cpf')?.value || ''),
      telefone: document.getElementById('c2-telefone')?.value.trim() || ''
    }
  };

  if (!dados.nome || !dados.contratante1.nome) {
    showToast('Preencha o nome do aluno e do Contratante 1.', 'warning');
    return;
  }

  let alunoSalvo = null;
  if (!Array.isArray(appState.alunos)) appState.alunos = [];

  if (idEdit) {
    const idx = appState.alunos.findIndex(a => a.id === idEdit);
    if (idx !== -1) {
      appState.alunos[idx] = { ...appState.alunos[idx], ...dados };
      alunoSalvo = appState.alunos[idx];
    }
  } else {
    alunoSalvo = {
      id: `A-${Date.now().toString().slice(-5)}`,
      ...dados,
      descontoMensal: 0,
      statusFinanceiro: 'Pendente',
      parcelasAnuais: Array(12).fill('Pendente'),
      frequenciaPercent: 100,
      notas: {},
      parecer: '',
      comunicadosPessoais: [],
      solicitacoes: []
    };
    appState.alunos.unshift(alunoSalvo);
  }

  if (alunoSalvo && cpfC1Limpo) {
    const contaResp = sincronizarResponsavelCpfNoCadastro(alunoSalvo, senhaPortal, exigirTroca);
    const emailAuth = respEmail || contaResp?.email_tecnico || cpfParaEmailTecnico(cpfC1Limpo);
    if (contaResp) {
      contaResp.email = emailAuth;
      contaResp.email_autenticacao = emailAuth;
    }
  }

  saveState();
  closeAlunoModal();
  renderSecretaria();
  showToast(idEdit ? 'Matrícula atualizada com sucesso!' : 'Aluno matriculado com sucesso!', 'success');

  if (typeof window.sincronizarDadosSupabase === 'function') {
    window.sincronizarDadosSupabase({ direction: 'push', manual: false });
  }
}

function excluirAluno(alunoId) {
  const a = (appState.alunos || []).find(item => item.id === alunoId);
  if (!a) return;
  if (!confirm(`Deseja realmente excluir o aluno ${a.nome}?`)) return;
  appState.alunos = appState.alunos.filter(item => item.id !== alunoId);
  saveState();
  renderSecretaria();
  showToast('Aluno removido.', 'info');
}

function renderAll() {
  if (typeof populateSelects === 'function') populateSelects();
  if (typeof renderDashboard === 'function') renderDashboard();
  if (typeof renderSecretaria === 'function') renderSecretaria();
  if (typeof renderTurmas === 'function') renderTurmas();
  if (typeof renderTimelineAulas === 'function') renderTimelineAulas();
  if (typeof isProfessor === 'function' && isProfessor() && typeof renderProfessorDashboard === 'function') {
    renderProfessorDashboard();
  }
  if (typeof isPais === 'function' && isPais() && typeof renderPortalPais === 'function') {
    renderPortalPais();
  }
}
function toggleSidebar(forceOpen = null) {
  const sidebar = document.getElementById('sidebar') || document.querySelector('aside');
  const overlay = document.getElementById('sidebar-overlay');
  if (!sidebar) return;

  const isClosed = sidebar.classList.contains('-translate-x-full') || sidebar.classList.contains('hidden');
  const abrir = forceOpen !== null ? forceOpen : isClosed;

  if (abrir) {
    sidebar.classList.remove('-translate-x-full', 'hidden');
    if (overlay) overlay.classList.remove('hidden');
  } else {
    sidebar.classList.add('-translate-x-full');
    if (overlay) overlay.classList.add('hidden');
  }
}

/* =========================================================
   MÓDULO PEDAGÓGICO: NOTAS, PRESENÇA & PARECERES
   ========================================================= */

function switchPedagogicoSubtab(subtab) {
  const tabs = ['notas', 'presenca', 'pareceres'];
  tabs.forEach(t => {
    const sec = document.getElementById(`ped-subtab-${t}`);
    const btn = document.getElementById(`ped-btn-${t}`);
    const ativo = t === subtab;

    if (sec) sec.classList.toggle('hidden', !ativo);
    if (btn) {
      btn.classList.toggle('bg-emeraldBrand', ativo);
      btn.classList.toggle('text-white', ativo);
      btn.classList.toggle('text-slate-600', !ativo);
    }
  });

  if (typeof populateSelects === 'function') populateSelects();

  if (subtab === 'notas') renderPedagogicoNotas();
  if (subtab === 'presenca') renderPresencaModule();
  if (subtab === 'pareceres') carregarParecerAluno();
}

/* ---------- 1. NOTAS & MÉDIAS ---------- */
function renderPedagogicoNotas() {
  const tbody = document.getElementById('tabela-notas-body');
  if (!tbody) return;

  const turmaSel = document.getElementById('ped-turma-select')?.value || '';
  const discSel = document.getElementById('ped-disciplina-select')?.value || 'Matemática';

  const alunos = (appState.alunos || []).filter(a => !turmaSel || a.turma === turmaSel);

  if (!alunos.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-8 text-center text-xs text-slate-500">Nenhum aluno encontrado nesta turma.</td></tr>`;
    return;
  }

  tbody.innerHTML = alunos.map(a => {
    const n = (a.notas && a.notas[discSel]) || { av1: '', av2: '', trab: '', recup: '' };
    const media = calcularMediaAluno(n);
    const situacao = media === null
      ? { txt: 'Pendente', cls: 'bg-slate-100 text-slate-600' }
      : media >= 7
        ? { txt: 'Aprovado', cls: 'bg-emerald-50 text-emerald-700' }
        : { txt: 'Recuperação', cls: 'bg-rose-50 text-rose-700' };

    return `
      <tr data-aluno-id="${a.id}" class="hover:bg-slate-50/70 transition">
        <td class="py-3 px-4 font-bold text-slate-900">${a.nome}</td>
        <td class="py-2 px-2 text-center"><input type="number" step="0.1" min="0" max="10" data-campo="av1" value="${n.av1 ?? ''}" class="nota-input w-16 text-center px-2 py-1 rounded-lg border border-slate-200 text-xs" /></td>
        <td class="py-2 px-2 text-center"><input type="number" step="0.1" min="0" max="10" data-campo="av2" value="${n.av2 ?? ''}" class="nota-input w-16 text-center px-2 py-1 rounded-lg border border-slate-200 text-xs" /></td>
        <td class="py-2 px-2 text-center"><input type="number" step="0.1" min="0" max="10" data-campo="trab" value="${n.trab ?? ''}" class="nota-input w-16 text-center px-2 py-1 rounded-lg border border-slate-200 text-xs" /></td>
        <td class="py-2 px-2 text-center"><input type="number" step="0.1" min="0" max="10" data-campo="recup" value="${n.recup ?? ''}" class="nota-input w-16 text-center px-2 py-1 rounded-lg border border-slate-200 text-xs" /></td>
        <td class="py-3 px-4 text-center font-extrabold text-slate-800">${media === null ? '—' : media.toFixed(1)}</td>
        <td class="py-3 px-4 text-center"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${situacao.cls}">${situacao.txt}</span></td>
      </tr>
    `;
  }).join('');
}

function calcularMediaAluno(n) {
  const vals = [n.av1, n.av2, n.trab].filter(v => v !== '' && v !== null && v !== undefined && !isNaN(Number(v))).map(Number);
  if (!vals.length) return null;
  const soma = vals.reduce((acc, v) => acc + v, 0);
  let media = soma / vals.length;
  if (n.recup !== '' && n.recup !== null && n.recup !== undefined && !isNaN(Number(n.recup))) {
    media = Math.max(media, Number(n.recup));
  }
  return media;
}

function salvarNotasPedagogicas() {
  const discSel = document.getElementById('ped-disciplina-select')?.value || 'Matemática';
  const rows = document.querySelectorAll('#tabela-notas-body tr[data-aluno-id]');

  rows.forEach(tr => {
    const alunoId = tr.dataset.alunoId;
    const aluno = (appState.alunos || []).find(a => a.id === alunoId);
    if (!aluno) return;
    if (!aluno.notas) aluno.notas = {};

    const getVal = campo => tr.querySelector(`input[data-campo="${campo}"]`)?.value ?? '';
    aluno.notas[discSel] = {
      av1: getVal('av1'),
      av2: getVal('av2'),
      trab: getVal('trab'),
      recup: getVal('recup')
    };
  });

  saveState();
  renderPedagogicoNotas();
  showToast('Notas salvas com sucesso!', 'success');
}

/* ---------- 2. LISTA DE PRESENÇA & CONTEÚDO ---------- */
function renderPresencaModule() {
  const tbody = document.getElementById('tabela-presenca-body');
  if (!tbody) return;

  const turmaSel = document.getElementById('pres-turma-select')?.value || '';
  const dataInput = document.getElementById('pres-data-input');
  if (dataInput && !dataInput.value) {
    dataInput.value = new Date().toISOString().split('T')[0];
  }
  const dataSel = dataInput?.value || new Date().toISOString().split('T')[0];

  const key = `${turmaSel}__${dataSel}`;
  if (!appState.diarios) appState.diarios = {};
  const diario = appState.diarios[key] || { professor: '', conteudo: '', avaliacao: '', registros: {} };

  const profEl = document.getElementById('pres-professor-input');
  const contEl = document.getElementById('pres-conteudo-input');
  const avalEl = document.getElementById('pres-avaliacao-input');
  if (profEl) profEl.value = diario.professor || '';
  if (contEl) contEl.value = diario.conteudo || '';
  if (avalEl) avalEl.value = diario.avaliacao || '';

  const alunos = (appState.alunos || []).filter(a => !turmaSel || a.turma === turmaSel);
  if (!alunos.length) {
    tbody.innerHTML = `<tr><td colspan="3" class="py-8 text-center text-xs text-slate-500">Nenhum aluno encontrado nesta turma.</td></tr>`;
    return;
  }

  tbody.innerHTML = alunos.map(a => {
    const reg = diario.registros?.[a.id] || { status: 'P', obs: '' };
    return `
      <tr data-aluno-id="${a.id}" class="hover:bg-slate-50/70 transition">
        <td class="py-3 px-4 font-bold text-slate-900">${a.nome}</td>
        <td class="py-2 px-3 text-center">
          <select data-campo="status" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold bg-white">
            <option value="P" ${reg.status === 'P' ? 'selected' : ''}>Presente</option>
            <option value="F" ${reg.status === 'F' ? 'selected' : ''}>Falta</option>
            <option value="J" ${reg.status === 'J' ? 'selected' : ''}>Justificada</option>
          </select>
        </td>
        <td class="py-2 px-4">
          <input type="text" data-campo="obs" value="${reg.obs || ''}" placeholder="Observação..." class="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs" />
        </td>
      </tr>
    `;
  }).join('');
}

function marcarTodosPresenca(status = 'P') {
  document.querySelectorAll('#tabela-presenca-body select[data-campo="status"]').forEach(sel => {
    sel.value = status;
  });
}

function salvarChamadaDia() {
  const turmaSel = document.getElementById('pres-turma-select')?.value || '';
  const dataSel = document.getElementById('pres-data-input')?.value || new Date().toISOString().split('T')[0];
  const key = `${turmaSel}__${dataSel}`;

  if (!appState.diarios) appState.diarios = {};
  const registros = {};

  document.querySelectorAll('#tabela-presenca-body tr[data-aluno-id]').forEach(tr => {
    registros[tr.dataset.alunoId] = {
      status: tr.querySelector('select[data-campo="status"]')?.value || 'P',
      obs: tr.querySelector('input[data-campo="obs"]')?.value.trim() || ''
    };
  });

  appState.diarios[key] = {
    turma: turmaSel,
    data: dataSel,
    professor: document.getElementById('pres-professor-input')?.value.trim() || '',
    conteudo: document.getElementById('pres-conteudo-input')?.value.trim() || '',
    avaliacao: document.getElementById('pres-avaliacao-input')?.value.trim() || '',
    registros
  };

  saveState();
  showToast('Chamada salva com sucesso!', 'success');
}

function renderCalendarioPresenca() {
  const grid = document.getElementById('calendario-presenca-grid');
  if (grid && !grid.innerHTML.trim()) {
    grid.innerHTML = `<div class="col-span-7 text-xs text-slate-400 py-3">Selecione uma data para registrar ou consultar a chamada.</div>`;
  }
}

/* ---------- 3. PARECERES & BOLETIM ---------- */
function carregarParecerAluno() {
  const alunoId = document.getElementById('parecer-aluno-select')?.value;
  const textarea = document.getElementById('parecer-texto');
  if (!textarea) return;
  const aluno = (appState.alunos || []).find(a => a.id === alunoId);
  textarea.value = aluno?.parecer || '';
}

function salvarParecerAluno() {
  const alunoId = document.getElementById('parecer-aluno-select')?.value;
  const texto = document.getElementById('parecer-texto')?.value.trim() || '';
  const aluno = (appState.alunos || []).find(a => a.id === alunoId);
  if (!aluno) {
    showToast('Selecione um aluno primeiro.', 'warning');
    return;
  }
  aluno.parecer = texto;
  saveState();
  showToast('Parecer descritivo salvo!', 'success');
}

function abrirBoletimAlunoSelecionado() {
  const alunoId = document.getElementById('parecer-aluno-select')?.value;
  const aluno = (appState.alunos || []).find(a => a.id === alunoId);
  if (!aluno) {
    showToast('Selecione um aluno para abrir o boletim.', 'warning');
    return;
  }
  showToast(`Boletim de ${aluno.nome} carregado.`, 'info');
}
/* =========================================================
   MÓDULO FINANCEIRO: MENSALIDADES, PLANO ANUAL & CONTRATOS
   ========================================================= */

function switchFinanceiroSubtab(subtab) {
  const tabs = ['mensalidades', 'contratos'];
  tabs.forEach(t => {
    const sec = document.getElementById(`fin-subtab-${t}`);
    const btn = document.getElementById(`fin-btn-${t}`);
    const ativo = t === subtab;

    if (sec) sec.classList.toggle('hidden', !ativo);
    if (btn) {
      btn.classList.toggle('bg-emeraldBrand', ativo);
      btn.classList.toggle('text-white', ativo);
      btn.classList.toggle('text-slate-600', !ativo);
    }
  });

  if (typeof populateSelects === 'function') populateSelects();

  if (subtab === 'mensalidades') {
    renderFinanceiro();
    renderPlanoAnual();
  }
  if (subtab === 'contratos') {
    gerarContrato2027();
  }
}

function renderFinanceiro() {
  const tbody = document.getElementById('tabela-financeiro-body');
  if (!tbody) return;

  const filtroStatus = document.getElementById('filter-fin-status')?.value || 'ALL';
  const alunos = (appState.alunos || []).filter(a => {
    const st = a.statusFinanceiro || 'Pendente';
    return filtroStatus === 'ALL' || st === filtroStatus;
  });

  if (!alunos.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-8 text-center text-xs text-slate-500">Nenhum registro financeiro encontrado.</td></tr>`;
    return;
  }

  const badgeCls = {
    Pago: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Pendente: 'bg-amber-50 text-amber-700 border-amber-200',
    Atrasado: 'bg-rose-50 text-rose-700 border-rose-200'
  };

  tbody.innerHTML = alunos.map(a => {
    const st = a.statusFinanceiro || 'Pendente';
    const valor = typeof valorLiquidoParcela === 'function' ? valorLiquidoParcela(a) : Number(a.mensalidade || 560);
    const venc = a.vencimento || 'Dia 10';
    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4">
          <div class="font-bold text-slate-900">${a.nome}</div>
          <div class="text-[11px] text-slate-500">${a.turma || '—'}</div>
        </td>
        <td class="py-3 px-4 text-xs text-slate-700">${a.turno || 'Padrão'}</td>
        <td class="py-3 px-4 font-bold text-slate-800">${typeof formatBRL === 'function' ? formatBRL(valor) : `R$ ${valor.toFixed(2)}`}</td>
        <td class="py-3 px-4 text-xs text-slate-600">${venc}</td>
        <td class="py-3 px-4">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badgeCls[st] || badgeCls.Pendente}">${st}</span>
        </td>
        <td class="py-3 px-4 text-right">
          <button type="button" onclick="alternarStatusFinanceiro('${a.id}')" class="px-2.5 py-1 rounded-lg bg-emeraldBrand-light text-emeraldBrand-dark text-xs font-bold hover:bg-emeraldBrand hover:text-white transition">
            Alternar Status
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function alternarStatusFinanceiro(alunoId) {
  const a = (appState.alunos || []).find(item => item.id === alunoId);
  if (!a) return;
  const ordem = ['Pendente', 'Pago', 'Atrasado'];
  const idx = ordem.indexOf(a.statusFinanceiro || 'Pendente');
  a.statusFinanceiro = ordem[(idx + 1) % ordem.length];
  saveState();
  renderFinanceiro();
  showToast(`Status de ${a.nome}: ${a.statusFinanceiro}`, 'info');
}

function renderPlanoAnual() {
  const tbody = document.getElementById('tabela-plano-anual-body');
  if (!tbody) return;

  const filtroTurma = document.getElementById('plano-anual-turma')?.value || 'ALL';
  const busca = (document.getElementById('plano-anual-busca')?.value || '').trim().toLowerCase();

  const alunos = (appState.alunos || []).filter(a => {
    const bateTurma = filtroTurma === 'ALL' || a.turma === filtroTurma;
    const bateBusca = !busca || String(a.nome || '').toLowerCase().includes(busca);
    return bateTurma && bateBusca;
  });

  if (!alunos.length) {
    tbody.innerHTML = `<tr><td colspan="14" class="py-8 text-center text-xs text-slate-500">Nenhum aluno encontrado.</td></tr>`;
    return;
  }

  const corParcela = {
    Pago: 'bg-emerald-100 text-emerald-800',
    Pendente: 'bg-amber-100 text-amber-800',
    Atrasado: 'bg-rose-100 text-rose-800'
  };

  tbody.innerHTML = alunos.map(a => {
    if (!Array.isArray(a.parcelasAnuais) || a.parcelasAnuais.length !== 12) {
      a.parcelasAnuais = Array(12).fill('Pendente');
    }
    const valorParc = typeof valorLiquidoParcela === 'function' ? valorLiquidoParcela(a) : Number(a.mensalidade || 560);
    const qtdPagas = a.parcelasAnuais.filter(p => p === 'Pago').length;

    const celulas = a.parcelasAnuais.map((st, i) => `
      <td class="py-2 px-1 text-center">
        <button type="button" onclick="alternarParcelaAnual('${a.id}', ${i})" class="w-9 py-1 rounded-md text-[10px] font-bold transition ${corParcela[st] || corParcela.Pendente}">
          ${st === 'Pago' ? 'PG' : st === 'Atrasado' ? 'AT' : 'PE'}
        </button>
      </td>
    `).join('');

    return `
      <tr class="hover:bg-slate-50/70">
        <td class="py-2.5 px-3 sticky left-0 bg-white z-10 font-bold text-slate-900 whitespace-nowrap">${a.nome}</td>
        ${celulas}
        <td class="py-2.5 px-3 text-right font-bold text-slate-700 whitespace-nowrap">${qtdPagas}/12 (${typeof formatBRL === 'function' ? formatBRL(qtdPagas * valorParc) : `R$ ${(qtdPagas * valorParc).toFixed(2)}`})</td>
      </tr>
    `;
  }).join('');
}

function alternarParcelaAnual(alunoId, mesIndex) {
  const a = (appState.alunos || []).find(item => item.id === alunoId);
  if (!a) return;
  if (!Array.isArray(a.parcelasAnuais) || a.parcelasAnuais.length !== 12) {
    a.parcelasAnuais = Array(12).fill('Pendente');
  }
  const ordem = ['Pendente', 'Pago', 'Atrasado'];
  const atual = a.parcelasAnuais[mesIndex] || 'Pendente';
  a.parcelasAnuais[mesIndex] = ordem[(ordem.indexOf(atual) + 1) % ordem.length];
  saveState();
  renderPlanoAnual();
}

function gerarContrato2027() {
  const textarea = document.getElementById('contrato-texto-editavel');
  const badge = document.getElementById('contrato-badge-modelo');
  if (!textarea) return;

  const alunoId = document.getElementById('contrato-aluno-select')?.value;
  const modelo = document.getElementById('contrato-modelo-select')?.value || 'padrao';
  const dataInput = document.getElementById('contrato-data-input');
  if (dataInput && !dataInput.value) dataInput.value = new Date().toISOString().split('T')[0];

  const a = (appState.alunos || []).find(item => item.id === alunoId);
  if (!a) {
    textarea.value = 'Selecione um aluno para gerar o contrato de 2027.';
    return;
  }

  if (badge) {
    badge.textContent = modelo === 'semi-integral' ? 'Modelo Semi-Integral 2027' : 'Modelo Padrão 2027';
  }

  const chave = `${a.id}__${modelo}`;
  if (appState.contratosSalvos && appState.contratosSalvos[chave]) {
    textarea.value = appState.contratosSalvos[chave];
    return;
  }

  const anuidade = modelo === 'semi-integral' ? 'R$ 9.360,00 (12x R$ 780,00)' : 'R$ 6.720,00 (12x R$ 560,00)';
  const resp = a.contratante1 || {};

  textarea.value = `CONTRATO DE PRESTAÇÃO DE SERVIÇOS EDUCACIONAIS — ANO LETIVO 2027

CONTRATADA: PENIEL ESCOLA CRISTÃ • CENTRO EDUCACIONAL SOUZA SANTOS
CONTRATANTE: ${resp.nome || 'Não informado'} | CPF: ${resp.cpf || 'Não informado'} | E-mail: ${resp.email || a.email || 'Não informado'}
ENDEREÇO: ${resp.endereco || 'Não informado'}
ALUNO(A): ${a.nome} | TURMA: ${a.turma || '—'} | TURNO: ${a.turno || '—'}

CLÁUSULA 1ª - DO OBJETO
O presente contrato tem por objeto a prestação de serviços educacionais referentes ao ano letivo de 2027.

CLÁUSULA 2ª - DA ANUIDADE E MENSALIDADES
Valor total: ${anuidade}, com vencimento mensal todo dia 10.

Data: ${dataInput?.value || new Date().toISOString().split('T')[0]}

________________________________________
Assinatura do Contratante`;
}

function salvarContratoEditado() {
  const alunoId = document.getElementById('contrato-aluno-select')?.value;
  const modelo = document.getElementById('contrato-modelo-select')?.value || 'padrao';
  const texto = document.getElementById('contrato-texto-editavel')?.value || '';
  if (!alunoId) {
    showToast('Selecione um aluno primeiro.', 'warning');
    return;
  }
  if (!appState.contratosSalvos) appState.contratosSalvos = {};
  appState.contratosSalvos[`${alunoId}__${modelo}`] = texto;
  saveState();
  showToast('Contrato salvo com sucesso!', 'success');
}

/* =========================================================
   MÓDULO VISÃO GERAL (DASHBOARD): CONTROLES, KPIs & GRÁFICOS
   ========================================================= */

let _dashChartMode = 'mensal';
let _chartAutoCycleTimer = null;

function toggleSimulacaoHora(event) {
  const input = event?.target || document.getElementById('simulacao-hora');
  const ativo = input?.type === 'checkbox' ? input.checked : Boolean(input?.value);
  if (!appState.simulacao) appState.simulacao = {};
  appState.simulacao.horaAtiva = ativo;
  appState.simulacao.horaValor = input?.value || '';
  if (typeof showToast === 'function') {
    showToast(ativo ? 'Simulação de horário ativada.' : 'Simulação de horário desativada.', 'info');
  }
}

function irParaAgoraTimeline() {
  const alvo =
    document.getElementById('timeline-agora') ||
    document.querySelector('[data-timeline-now]') ||
    document.getElementById('dashboard-timeline');
  if (alvo && typeof alvo.scrollIntoView === 'function') {
    alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else if (typeof showToast === 'function') {
    const agora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    showToast(`Posicionado no horário atual: ${agora}`, 'info');
  }
}

/* =========================================================
   MÓDULO AULAS & TIMELINE (VISÃO GERAL)
   ========================================================= */

function openAulaModal(aulaId = null) {
  const modal = document.getElementById('modal-aula') || document.getElementById('modal-nova-aula');
  if (!modal) return;

  // Garante que TODOS os selects de turma (incluindo o do modal de aula) estejam preenchidos
  if (typeof populateSelects === 'function') populateSelects();
  modal.querySelectorAll('select').forEach(sel => {
    const idOuNome = `${sel.id} ${sel.name}`.toLowerCase();
    if (idOuNome.includes('turma') && sel.options.length === 0) {
      const turmas = (appState.turmas || []).filter(t => t && (t.nome || t.id));
      sel.innerHTML = '';
      turmas.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t.nome || t.id;
        opt.textContent = t.nome + (t.turno ? ` (${t.turno})` : '');
        sel.appendChild(opt);
      });
    }
  });

  const form = modal.querySelector('form');
  if (form) form.reset();

  // Se estiver editando uma aula existente
  const elId = document.getElementById('aula-id');
  if (elId) elId.value = aulaId || '';

  if (aulaId && Array.isArray(appState.aulas)) {
    const aula = appState.aulas.find(a => a.id === aulaId);
    if (aula) {
      const elTurma = modal.querySelector('#aula-turma, [name="turma"]');
      const elDisc = modal.querySelector('#aula-disciplina, [name="disciplina"]');
      const elProf = modal.querySelector('#aula-professor, [name="professor"]');
      const elData = modal.querySelector('#aula-data, [name="data"]');
      const elHoraIni = modal.querySelector('#aula-hora-inicio, #aula-inicio, [name="horaInicio"]');
      const elHoraFim = modal.querySelector('#aula-hora-fim, #aula-fim, [name="horaFim"]');

      if (elTurma) elTurma.value = aula.turma || '';
      if (elDisc) elDisc.value = aula.disciplina || '';
      if (elProf) elProf.value = aula.professor || '';
      if (elData) elData.value = aula.data || '';
      if (elHoraIni) elHoraIni.value = aula.horaInicio || '';
      if (elHoraFim) elHoraFim.value = aula.horaFim || '';
    }
  }

  modal.classList.remove('hidden');
}

function salvarAula(event) {
  if (event) event.preventDefault();
  const modal = document.getElementById('modal-aula') || document.getElementById('modal-nova-aula');
  if (!modal) return;

  const idEdit = document.getElementById('aula-id')?.value || '';
  const turma = modal.querySelector('#aula-turma, [name="turma"]')?.value || '';
  const disciplina = modal.querySelector('#aula-disciplina, [name="disciplina"]')?.value.trim() || 'Aula';
  const professor = modal.querySelector('#aula-professor, [name="professor"]')?.value.trim() || '';
  const data = modal.querySelector('#aula-data, [name="data"]')?.value || new Date().toISOString().split('T')[0];
  const horaInicio = modal.querySelector('#aula-hora-inicio, #aula-inicio, [name="horaInicio"]')?.value || '08:00';
  const horaFim = modal.querySelector('#aula-hora-fim, #aula-fim, [name="horaFim"]')?.value || '09:00';

  if (!Array.isArray(appState.aulas)) appState.aulas = [];

  const dados = { turma, disciplina, professor, data, horaInicio, horaFim };
  if (idEdit) {
    const idx = appState.aulas.findIndex(a => a.id === idEdit);
    if (idx !== -1) appState.aulas[idx] = { ...appState.aulas[idx], ...dados };
  } else {
    appState.aulas.push({ id: `AU-${Date.now().toString().slice(-5)}`, ...dados });
  }

  saveState();
  closeAulaModal();
  renderTimelineAulas();
  if (typeof showToast === 'function') showToast('Aula salva na timeline!', 'success');
}

/* =========================================================
   TIMELINE ARRASTÁVEL (DRAG & DROP) + HORÁRIO INÍCIO / FIM
   ========================================================= */

window._timelineHorarios = ['07:30', '08:20', '09:10', '10:00', '10:50', '13:30', '14:20', '15:10', '16:00', '16:50'];

function _calcularFimSlot(horarioInicio, duracaoSlots = 1) {
  const hrs = window._timelineHorarios;
  const idx = hrs.indexOf(horarioInicio);
  if (idx === -1) return horarioInicio;
  const idxFim = Math.min(hrs.length - 1, idx + Math.max(1, duracaoSlots));
  // Se estiver no último slot, soma 50 min
  if (idx + duracaoSlots >= hrs.length) {
    const [h, m] = hrs[hrs.length - 1].split(':').map(Number);
    const total = h * 60 + m + 50;
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  }
  return hrs[idxFim];
}

function renderTimelineAulas() {
  const container = document.getElementById('timeline-horizontal-container');
  const resumoEl = document.getElementById('timeline-resumo-dia');
  if (!container) return;

  const alunos = Array.isArray(appState.alunos) ? appState.alunos : [];
  const turmas = Array.isArray(appState.turmas) ? appState.turmas : [];
  const horarios = window._timelineHorarios;
  const disciplinas = ['Matemática', 'Português', 'Ciências', 'História', 'Geografia', 'Artes', 'Inglês'];

  const filtroTurma = document.getElementById('timeline-turma-filter')?.value || 'ALL';
  const dataRef = document.getElementById('timeline-data-input')?.value || new Date().toISOString().slice(0, 10);

  let listaTurmas = turmas.length
    ? turmas.map(t => ({ nome: t.nome, turno: t.turno || 'Manhã', professor: t.professor || 'Regente' }))
    : [...new Set(alunos.map(a => a.turma || 'Turma Geral'))].map(nome => ({ nome, turno: 'Manhã', professor: 'Regente' }));

  if (filtroTurma && filtroTurma !== 'ALL') {
    listaTurmas = listaTurmas.filter(t => t.nome === filtroTurma);
  }

  if (!Array.isArray(appState.aulas) || appState.aulas.length === 0) {
    appState.aulas = [];
    const todasTurmas = turmas.length
      ? turmas.map(t => ({ nome: t.nome, turno: t.turno || 'Manhã', professor: t.professor || 'Regente' }))
      : listaTurmas;

    todasTurmas.forEach((t, ti) => {
      const slots = t.turno.toLowerCase().includes('tarde')
        ? ['13:30', '14:20', '15:10', '16:00']
        : ['07:30', '08:20', '09:10', '10:00'];

      slots.forEach((hr, si) => {
        appState.aulas.push({
          id: `A-${ti}-${si}-${Date.now().toString().slice(-3)}`,
          data: dataRef,
          turma: t.nome,
          disciplina: disciplinas[(ti + si) % disciplinas.length],
          professor: t.professor,
          horario: hr,
          duracaoSlots: 1,
          horarioFim: _calcularFimSlot(hr, 1),
          status: si === 0 ? 'Em andamento' : (si === 1 ? 'Próxima' : 'Agendada'),
          conteudo: ''
        });
      });
    });
    if (typeof saveState === 'function') saveState();
  }

  const listaAulas = appState.aulas;
  window._timelineAulasAtuais = listaAulas;

  if (resumoEl) {
    resumoEl.textContent = `${listaTurmas.length} turma(s) • ${listaAulas.length} aula(s) • Arraste para mover`;
  }

  if (!listaTurmas.length) {
    container.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">Nenhuma turma cadastrada para exibir na grade.</div>`;
    return;
  }

  const badgeCor = status => {
    const s = (status || '').toLowerCase();
    if (s.includes('andamento')) return 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100';
    if (s.includes('próxima') || s.includes('proxima')) return 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100';
    if (s.includes('conclu')) return 'bg-slate-50 border-slate-300 text-slate-600 hover:bg-slate-100';
    if (s.includes('ocorr')) return 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100';
    return 'bg-sky-50 border-sky-200 text-sky-800 hover:bg-sky-100';
  };

  container.innerHTML = `
    <div class="overflow-x-auto pb-2">
      <div class="min-w-[1150px]">
        <!-- Cabeçalho limpo: apenas os horários na parte superior -->
        <div class="grid items-center border-b border-slate-200 pb-2 mb-1" style="grid-template-columns: 160px repeat(${horarios.length}, minmax(105px, 1fr));">
          <div class="text-[11px] font-bold text-slate-400 uppercase px-2">Turma / Turno</div>
          ${horarios.map(hr => `
            <div class="text-center text-[11px] font-extrabold text-slate-500">
              ${hr}
            </div>
          `).join('')}
        </div>

        <!-- Faixas horizontais contínuas (sem quadrantes/bordas tracejadas) -->
        <div class="divide-y divide-slate-100">
          ${listaTurmas.map(t => {
            const celulas = [];
            for (let i = 0; i < horarios.length; i++) {
              const hr = horarios[i];
              const aula = listaAulas.find(a => a.turma === t.nome && a.horario === hr);

              if (!aula) {
                celulas.push(`
                  <div
                    ondragover="onTimelineDragOver(event)"
                    ondragleave="onTimelineDragLeave(event)"
                    ondrop="onTimelineDrop(event, '${t.nome.replace(/'/g, "\\'")}', '${hr}')"
                    class="min-h-[64px] rounded-xl transition-colors"
                    title="Solte uma aula aqui (${hr})"
                  ></div>
                `);
                continue;
              }

              const span = Math.max(1, Math.min(Number(aula.duracaoSlots || 1), horarios.length - i));
              const fim = aula.horarioFim || _calcularFimSlot(aula.horario, span);
              const keyConteudo = `${dataRef}_${aula.turma}_${aula.horario}_${aula.disciplina}`;
              const temConteudo = Boolean((appState.conteudosAula && appState.conteudosAula[keyConteudo]) || aula.conteudo);

              celulas.push(`
                <div
                  draggable="true"
                  ondragstart="onTimelineDragStart(event, '${aula.id}')"
                  ondragend="onTimelineDragEnd(event)"
                  ondragover="onTimelineDragOver(event)"
                  ondrop="onTimelineDrop(event, '${t.nome.replace(/'/g, "\\'")}', '${hr}')"
                  onclick="abrirModalDetalheAula('${aula.id}')"
                  style="grid-column: span ${span} / span ${span};"
                  class="group relative text-left p-2 rounded-xl border ${badgeCor(aula.status)} shadow-sm flex flex-col justify-between min-h-[60px] my-1 cursor-grab active:cursor-grabbing transition select-none"
                  title="Arraste para mudar horário • Clique para detalhes (${aula.horario} - ${fim})"
                >
                  <div class="flex items-center justify-between gap-1 w-full">
                    <span class="text-[11px] font-bold truncate">${aula.disciplina || 'Aula'}</span>
                    <div class="flex items-center gap-1 shrink-0">
                      ${temConteudo ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-600" title="Conteúdo registrado"></span>' : ''}
                      <button
                        type="button"
                        onclick="event.stopPropagation(); ajustarDuracaoAula('${aula.id}', -1)"
                        class="opacity-0 group-hover:opacity-100 w-4 h-4 rounded bg-white/80 hover:bg-white text-[10px] font-extrabold leading-none transition"
                        title="Diminuir duração"
                      >−</button>
                      <button
                        type="button"
                        onclick="event.stopPropagation(); ajustarDuracaoAula('${aula.id}', 1)"
                        class="opacity-0 group-hover:opacity-100 w-4 h-4 rounded bg-white/80 hover:bg-white text-[10px] font-extrabold leading-none transition"
                        title="Aumentar duração"
                      >+</button>
                    </div>
                  </div>
                  <div class="text-[10px] opacity-80 truncate w-full">${aula.professor || 'Regente'}</div>
                  <div class="flex items-center justify-between text-[9px] font-bold uppercase opacity-75">
                    <span>${aula.horario}–${fim}</span>
                    <span>${aula.status || 'Agendada'}</span>
                  </div>
                </div>
              `);

              i += (span - 1);
            }

            return `
              <div class="grid gap-1.5 items-center py-1" style="grid-template-columns: 160px repeat(${horarios.length}, minmax(105px, 1fr));">
                <div class="px-2 py-1.5 flex flex-col justify-center">
                  <div class="text-xs font-bold text-slate-800 truncate">${t.nome}</div>
                  <div class="text-[10px] text-slate-500 truncate">${t.turno} • ${t.professor}</div>
                </div>
                ${celulas.join('')}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}
function closeTurmaModal() {
  document.getElementById('modal-turma')?.classList.add('hidden');
}

function salvarTurma(event) {
  if (event) event.preventDefault();
  const modal = document.getElementById('modal-turma');
  if (!modal) return;

  const idEdit = modal.querySelector('#turma-id, [name="turmaId"]')?.value || '';
  const nome = modal.querySelector('#turma-nome, [name="nome"]')?.value.trim() || '';
  const turno = modal.querySelector('#turma-turno, [name="turno"]')?.value || 'Manhã';
  const professor = modal.querySelector('#turma-professor, [name="professor"]')?.value.trim() || '';
  const capacidade = Number(modal.querySelector('#turma-capacidade, [name="capacidade"]')?.value) || 25;

  if (!nome) {
    if (typeof showToast === 'function') showToast('Informe o nome da turma.', 'warning');
    return;
  }

  if (!Array.isArray(appState.turmas)) appState.turmas = [];

  if (idEdit) {
    const idx = appState.turmas.findIndex(t => t.id === idEdit);
    if (idx !== -1) appState.turmas[idx] = { ...appState.turmas[idx], nome, turno, professor, capacidade };
  } else {
    appState.turmas.push({ id: `T-${Date.now().toString().slice(-5)}`, nome, turno, professor, capacidade });
  }

  saveState();
  closeTurmaModal();
  if (typeof populateSelects === 'function') populateSelects();
  renderTurmas();
  if (typeof showToast === 'function') showToast(idEdit ? 'Turma atualizada!' : 'Turma cadastrada!', 'success');
}

function excluirTurma(turmaId) {
  const t = (appState.turmas || []).find(item => item.id === turmaId);
  if (!t) return;
  if (!confirm(`Deseja realmente excluir a turma ${t.nome}?`)) return;
  appState.turmas = appState.turmas.filter(item => item.id !== turmaId);
  saveState();
  if (typeof populateSelects === 'function') populateSelects();
  renderTurmas();
  if (typeof showToast === 'function') showToast('Turma removida.', 'info');
}

/* =========================================================
   RENDER DASHBOARD COMPLETO (KPIs + LATERAL + TURMAS + GRÁFICO)
   ========================================================= */

let _dashChartInstance = null;

function renderDashboard() {
  const alunos = Array.isArray(appState.alunos) ? appState.alunos : [];
  const turmas = Array.isArray(appState.turmas) ? appState.turmas : [];
  const diarios = appState.diarios && typeof appState.diarios === 'object' ? Object.values(appState.diarios) : [];

  const alunosAtivos = alunos.filter(a => (a.status || 'Ativo') === 'Ativo');
  const totalAlunos = alunosAtivos.length;
  const totalTurmas = turmas.length;

  // Receita prevista mensal e recebida
  const receitaPrevista = alunosAtivos.reduce((acc, a) => acc + Number(a.mensalidade || 0), 0);
  const receitaRecebida = alunosAtivos
    .filter(a => (a.statusFinanceiro || 'Pendente') === 'Pago')
    .reduce((acc, a) => acc + Number(a.mensalidade || 0), 0);

  // Cálculo de frequência média a partir dos diários de chamada
  let totalReg = 0;
  let totalPresentes = 0;
  diarios.forEach(d => {
    Object.values(d.registros || {}).forEach(r => {
      totalReg++;
      if (r.status === 'P' || r.status === 'J') totalPresentes++;
    });
  });
  const freqMedia = totalReg ? Math.round((totalPresentes / totalReg) * 100) : 0;

  const fmtBRL = v => typeof formatBRL === 'function' ? formatBRL(v) : `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

  // 1. Atualiza os 4 cards de KPI no topo (pelos IDs mais comuns)
  const setText = (ids, value) => {
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    });
  };

  setText(['kpi-alunos', 'kpi-alunos-total', 'kpi-total-alunos', 'dash-kpi-alunos'], String(totalAlunos));
  setText(['kpi-turmas', 'kpi-turmas-ativas', 'kpi-total-turmas', 'dash-kpi-turmas'], String(totalTurmas));
  setText(['kpi-frequencia', 'kpi-freq-media', 'dash-kpi-frequencia'], `${freqMedia}%`);
  setText(['kpi-receita', 'kpi-mensalidades-pagas', 'kpi-receita-mensal', 'dash-kpi-receita'], fmtBRL(receitaRecebida || receitaPrevista));

  // Fallback: procura dentro dos cards que têm onclick="handleKpiCardClick(...)"
  document.querySelectorAll('[onclick*="handleKpiCardClick"]').forEach(card => {
    const txt = (card.textContent || '').toLowerCase();
    const numEl = card.querySelector('.text-2xl, .text-3xl, .text-4xl, .font-extrabold');
    if (!numEl) return;

    if (txt.includes('aluno') || txt.includes('matríc')) numEl.textContent = String(totalAlunos);
    else if (txt.includes('turma')) numEl.textContent = String(totalTurmas);
    else if (txt.includes('frequ')) numEl.textContent = `${freqMedia}%`;
    else if (txt.includes('mensal') || txt.includes('receita') || txt.includes('fatur')) numEl.textContent = fmtBRL(receitaRecebida);
  });

  // 2. Atualiza o resumo da barra lateral (se existir)
  setText(['sidebar-freq-percent', 'sidebar-presenca-percent'], `${freqMedia}%`);
  setText(['sidebar-receita-paga', 'sidebar-receita-valor'], fmtBRL(receitaRecebida));

  // 3. Atualiza o bloco "Turmas em Operação" (se existir container)
  const turmasOperacaoEl =
    document.getElementById('dash-turmas-operacao') ||
    document.getElementById('dashboard-turmas-list') ||
    document.getElementById('turmas-operacao-list');

  if (turmasOperacaoEl) {
    if (!turmas.length) {
      turmasOperacaoEl.innerHTML = `<div class="text-xs text-slate-400">Nenhuma turma cadastrada.</div>`;
    } else {
      turmasOperacaoEl.innerHTML = turmas.map(t => {
        const qtd = alunosAtivos.filter(a => a.turma === t.nome).length;
        return `
          <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
            <div>
              <div class="font-bold text-slate-800">${t.nome}</div>
              <div class="text-[11px] text-slate-500">${t.turno || 'Manhã'} • ${t.professor || 'Sem regente'}</div>
            </div>
            <span class="font-extrabold text-emerald-700">${qtd} aluno(s)</span>
          </div>
        `;
      }).join('');
    }
  }

  // 4. Desenha o gráfico "Média da Escola por Disciplina" (usando Chart.js se carregado)
  const canvas = document.getElementById('chart-dash-disciplinas') || document.querySelector('#tab-dashboard canvas');
  if (canvas && typeof Chart !== 'undefined') {
    const disciplinas = ['Matemática', 'Português', 'Ciências', 'História', 'Geografia'];
    const medias = disciplinas.map(disc => {
      const vals = [];
      alunosAtivos.forEach(a => {
        const n = a.notas?.[disc];
        if (!n) return;
        const m = typeof calcularMediaAluno === 'function' ? calcularMediaAluno(n) : null;
        if (m !== null) vals.push(m);
      });
      if (!vals.length) return 0;
      return Number((vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(1));
    });

    if (_dashChartInstance) _dashChartInstance.destroy();
    _dashChartInstance = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: disciplinas,
        datasets: [{
          label: 'Média da Escola',
          data: medias,
          backgroundColor: '#10b981',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, max: 10 } },
        plugins: { legend: { display: false } }
      }

    });
  }

    if (typeof renderSidebarPieCharts === 'function') renderSidebarPieCharts();
    if (typeof renderTimelineAulas === 'function') renderTimelineAulas();
}

/* =========================================================
   CONFIGURAÇÕES DA ESCOLA & FOCO DE GRÁFICO (ROSCAS/PIZZA)
   ========================================================= */

function carregarConfiguracoes() {
  const cfg = (appState && appState.config && typeof appState.config === 'object')
    ? appState.config
    : {};

  const setVal = (ids, val) => {
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el && val !== undefined && val !== null) el.value = val;
    });
  };

  setVal(['cfg-escola-nome', 'config-escola-nome', 'cfg-nome'], cfg.nomeEscola || 'Peniel Escola Cristã');
  setVal(['cfg-escola-cnpj', 'config-escola-cnpj', 'cfg-cnpj'], cfg.cnpj || '');
  setVal(['cfg-escola-ano', 'config-escola-ano', 'cfg-ano'], cfg.anoLetivo || '2027');
  setVal(['cfg-escola-email', 'config-escola-email', 'cfg-email'], cfg.email || '');
  setVal(['cfg-escola-tel', 'config-escola-tel', 'cfg-telefone'], cfg.telefone || '');
  setVal(['cfg-escola-endereco', 'config-escola-endereco', 'cfg-endereco'], cfg.endereco || '');
}

function cyclePieSliceFocus(tipo = 'default') {
  const chaves = ['frequencia', 'receita', 'turmas'];
  window._pieFocusIndex = ((window._pieFocusIndex || 0) + 1) % chaves.length;

  if (window._dashChartInstance) {
    const dataset = window._dashChartInstance.data?.datasets?.[0];
    if (dataset && Array.isArray(dataset.data) && dataset.data.length > 0) {
      const idx = window._pieFocusIndex % dataset.data.length;
      if (typeof window._dashChartInstance.setActiveElements === 'function') {
        window._dashChartInstance.setActiveElements([{ datasetIndex: 0, index: idx }]);
        window._dashChartInstance.update();
      }
    }
  }

  if (typeof renderDashboard === 'function') {
    renderDashboard();
  }
}

function renderSidebarPieCharts() {
  if (typeof Chart === 'undefined') return;

  const alunos = (appState.alunos || []).filter(a => (a.status || 'Ativo') === 'Ativo');
  const diarios = appState.diarios && typeof appState.diarios === 'object'
    ? Object.values(appState.diarios)
    : [];

  // 1. Frequência: diários salvos ou frequenciaPercent dos alunos
  let totalReg = 0;
  let presentes = 0;
  diarios.forEach(d => {
    Object.values(d.registros || {}).forEach(r => {
      totalReg++;
      if (r.status === 'P' || r.status === 'J') presentes++;
    });
  });

  let pctFreq = 0;
  let dataFreq = [0, 1];
  if (totalReg > 0) {
    const faltas = Math.max(0, totalReg - presentes);
    pctFreq = Math.round((presentes / totalReg) * 100);
    dataFreq = [presentes, faltas];
  } else if (alunos.length > 0) {
    const somaFreq = alunos.reduce((acc, a) => acc + Number(a.frequenciaPercent ?? 100), 0);
    pctFreq = Math.round(somaFreq / alunos.length);
    dataFreq = [pctFreq, Math.max(0, 100 - pctFreq)];
  }

  // 2. Receita: Pago vs Pendente/Atrasado
  const paga = alunos
    .filter(a => (a.statusFinanceiro || 'Pendente') === 'Pago')
    .reduce((acc, a) => acc + Number(a.mensalidade || 0), 0);
  const pendente = alunos
    .filter(a => (a.statusFinanceiro || 'Pendente') !== 'Pago')
    .reduce((acc, a) => acc + Number(a.mensalidade || 0), 0);

  const setTxt = (ids, val) => ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
  const fmtBRL = v => typeof formatBRL === 'function'
    ? formatBRL(v)
    : `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

  setTxt(['sidebar-freq-percent', 'sidebar-presenca-percent', 'pie-freq-pct'], `${pctFreq}%`);
  setTxt(['sidebar-receita-paga', 'sidebar-receita-valor', 'pie-receita-val'], fmtBRL(paga));

  // Busca pelos IDs conhecidos e, se não achar, pega o 1º e o 2º canvas da sidebar (<aside>)
  const sidebarCanvases = Array.from(document.querySelectorAll('aside canvas'));

  const canvasFreq =
    document.getElementById('chart-sidebar-frequencia') ||
    document.getElementById('chart-frequencia') ||
    document.getElementById('pie-frequencia') ||
    sidebarCanvases[0] ||
    null;

  const canvasReceita =
    document.getElementById('chart-sidebar-receita') ||
    document.getElementById('chart-receita') ||
    document.getElementById('pie-receita') ||
    sidebarCanvases.find(c => c !== canvasFreq) ||
    null;

  // Configuração de animação suave para os dois gráficos de rosca
  const animacaoRosca = {
    duration: 1200,
    easing: 'easeOutQuart',
    animateRotate: true,
    animateScale: true
  };

  if (canvasFreq) {
    if (window._pieFreqInstance) window._pieFreqInstance.destroy();
    window._pieFreqInstance = new Chart(canvasFreq, {
      type: 'doughnut',
      data: {
        labels: ['Presença', 'Faltas'],
        datasets: [{
          data: dataFreq,
          backgroundColor: ['#10b981', '#e2e8f0'],
          hoverOffset: 4,
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        animation: animacaoRosca,
        plugins: { legend: { display: false } }
      }
    });
  }

  if (canvasReceita) {
    if (window._pieReceitaInstance) window._pieReceitaInstance.destroy();
    const temValor = (paga + pendente) > 0;
    window._pieReceitaInstance = new Chart(canvasReceita, {
      type: 'doughnut',
      data: {
        labels: ['Recebida', 'Pendente'],
        datasets: [{
          data: temValor ? [paga, pendente] : [0, 1],
          backgroundColor: temValor ? ['#059669', '#f59e0b'] : ['#e2e8f0', '#f1f5f9'],
          hoverOffset: 4,
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        animation: animacaoRosca,
        plugins: { legend: { display: false } }
      }
    });
  }
}

/* =========================================================
   HANDLERS DE DRAG & DROP BLINDADOS (NO ESCOPO GLOBAL)
   ========================================================= */

window._dragAulaId = null;
window._acabouDeArrastar = false;

window.onTimelineDragStart = function (event, aulaId) {
  window._dragAulaId = aulaId;
  window._acabouDeArrastar = true;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(aulaId));
  }
  event.currentTarget.classList.add('opacity-50', 'scale-95');
};

window.onTimelineDragEnd = function (event) {
  event.currentTarget.classList.remove('opacity-50', 'scale-95');
  document.querySelectorAll('.timeline-drop-active').forEach(el => {
    el.classList.remove('timeline-drop-active', 'ring-2', 'ring-emerald-400', 'bg-emerald-50/70');
  });
  setTimeout(() => { window._acabouDeArrastar = false; }, 150);
};

window.onTimelineDragOver = function (event) {
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
  event.currentTarget.classList.add('timeline-drop-active', 'ring-2', 'ring-emerald-400', 'bg-emerald-50/70');
  return false;
};

window.onTimelineDragLeave = function (event) {
  event.currentTarget.classList.remove('timeline-drop-active', 'ring-2', 'ring-emerald-400', 'bg-emerald-50/70');
};

window.onTimelineDrop = function (event, turmaDestino, horarioDestino) {
  event.preventDefault();
  event.stopPropagation();
  event.currentTarget.classList.remove('timeline-drop-active', 'ring-2', 'ring-emerald-400', 'bg-emerald-50/70');

  const aulaId = (event.dataTransfer && event.dataTransfer.getData('text/plain')) || window._dragAulaId;
  if (!aulaId || !Array.isArray(appState.aulas)) return false;

  const aula = appState.aulas.find(a => String(a.id) === String(aulaId));
  if (!aula) return false;

  aula.turma = turmaDestino;
  aula.horario = horarioDestino;
  aula.horarioFim = _calcularFimSlot(horarioDestino, aula.duracaoSlots || 1);

  if (typeof saveState === 'function') saveState();
  if (typeof showToast === 'function') {
    showToast(`Aula movida para ${turmaDestino} (${aula.horario}–${aula.horarioFim})`, 'success');
  }
  renderTimelineAulas();
  return false;
};

window.ajustarDuracaoAula = function (aulaId, delta) {
  if (!Array.isArray(appState.aulas)) return;
  const aula = appState.aulas.find(a => String(a.id) === String(aulaId));
  if (!aula) return;

  const horarios = window._timelineHorarios;
  const idx = horarios.indexOf(aula.horario);
  const maxSpan = idx === -1 ? 4 : Math.max(1, horarios.length - idx);
  const novaDuracao = Math.max(1, Math.min(maxSpan, Number(aula.duracaoSlots || 1) + delta));

  aula.duracaoSlots = novaDuracao;
  aula.horarioFim = _calcularFimSlot(aula.horario, novaDuracao);

  if (typeof saveState === 'function') saveState();
  renderTimelineAulas();
};

/* =========================================================
   MODAL DE DETALHE DA AULA (CONTEÚDO & CHAMADA)
   ========================================================= */

function _garantirModalDetalheAula() {
  let modal = document.getElementById('modal-detalhe-aula-timeline');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'modal-detalhe-aula-timeline';
  modal.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4';
  modal.innerHTML = `
    <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden">
      <div class="flex items-start justify-between gap-3 p-5 border-b border-slate-100 bg-slate-50/70">
        <div>
          <span id="det-aula-badge" class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 mb-1">Em andamento</span>
          <h3 id="det-aula-titulo" class="text-base font-extrabold text-slate-900">Disciplina</h3>
          <p id="det-aula-subtitulo" class="text-xs text-slate-500 mt-0.5">Turma • Horário • Professor</p>
        </div>
        <button type="button" onclick="fecharModalDetalheAula()" class="w-8 h-8 rounded-lg hover:bg-slate-200/70 text-slate-500 flex items-center justify-center text-sm font-bold">✕</button>
      </div>

      <div class="p-5 space-y-4">
        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <div class="text-[10px] font-bold text-slate-400 uppercase">Data da Aula</div>
            <div id="det-aula-data" class="font-bold text-slate-800 mt-0.5">--/--/----</div>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <div class="text-[10px] font-bold text-slate-400 uppercase">Alunos na Turma</div>
            <div id="det-aula-qtd-alunos" class="font-bold text-slate-800 mt-0.5">0 aluno(s)</div>
          </div>
        </div>

        <div class="space-y-1.5">
          <label for="det-aula-conteudo" class="block text-xs font-bold text-slate-700">Conteúdo de Aula / Diário do Dia</label>
          <textarea
            id="det-aula-conteudo"
            rows="4"
            placeholder="Descreva o conteúdo ministrado, atividades, páginas do livro ou observações da turma..."
            class="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          ></textarea>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onclick="irParaPresencaDaAula()"
            class="px-3.5 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition"
          >
            Ir para Presença dos Alunos
          </button>

          <div class="flex gap-2">
            <button
              type="button"
              onclick="fecharModalDetalheAula()"
              class="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition"
            >
              Fechar
            </button>
            <button
              type="button"
              onclick="salvarConteudoAulaModal()"
              class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition"
            >
              Salvar Conteúdo
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.addEventListener('click', e => {
    if (e.target === modal) fecharModalDetalheAula();
  });

  document.body.appendChild(modal);
  return modal;
}

window.abrirModalDetalheAula = function (aulaId) {
  if (window._acabouDeArrastar) return;
  const aula = (window._timelineAulasAtuais || []).find(a => a.id === aulaId);
  if (!aula) return;

  window._aulaSelecionadaTimeline = aula;
  const dataRef = document.getElementById('timeline-data-input')?.value || aula.data || new Date().toISOString().slice(0, 10);
  const qtdAlunos = (appState.alunos || []).filter(a => (a.status || 'Ativo') === 'Ativo' && a.turma === aula.turma).length;

  const keyConteudo = `${dataRef}_${aula.turma}_${aula.horario}_${aula.disciplina}`;
  const conteudoSalvo = (appState.conteudosAula && appState.conteudosAula[keyConteudo]) || aula.conteudo || '';

  const modal = _garantirModalDetalheAula();
  document.getElementById('det-aula-badge').textContent = aula.status || 'Agendada';
  document.getElementById('det-aula-titulo').textContent = `${aula.disciplina || 'Aula'} • ${aula.turma}`;
  document.getElementById('det-aula-subtitulo').textContent = `${aula.horario || '--:--'} • Prof. ${aula.professor || 'Regente'}`;
  document.getElementById('det-aula-data').textContent = dataRef.split('-').reverse().join('/');
  document.getElementById('det-aula-qtd-alunos').textContent = `${qtdAlunos} aluno(s)`;
  document.getElementById('det-aula-conteudo').value = conteudoSalvo;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

window.fecharModalDetalheAula = function () {
  const modal = document.getElementById('modal-detalhe-aula-timeline');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
};

window.salvarConteudoAulaModal = function () {
  const aula = window._aulaSelecionadaTimeline;
  if (!aula) return;

  const dataRef = document.getElementById('timeline-data-input')?.value || aula.data || new Date().toISOString().slice(0, 10);
  const texto = document.getElementById('det-aula-conteudo')?.value.trim() || '';
  const keyConteudo = `${dataRef}_${aula.turma}_${aula.horario}_${aula.disciplina}`;

  if (!appState.conteudosAula || typeof appState.conteudosAula !== 'object') {
    appState.conteudosAula = {};
  }
  appState.conteudosAula[keyConteudo] = texto;

  if (typeof saveState === 'function') saveState();
  if (typeof showToast === 'function') showToast('Conteúdo da aula salvo!', 'success');
  renderTimelineAulas();
  fecharModalDetalheAula();
};

window.irParaPresencaDaAula = function () {
  const aula = window._aulaSelecionadaTimeline;
  if (!aula) return;

  const dataRef = document.getElementById('timeline-data-input')?.value || aula.data || new Date().toISOString().slice(0, 10);
  fecharModalDetalheAula();

  if (typeof switchTab === 'function') switchTab('pedagogico');
  if (typeof switchPedagogicoSubtab === 'function') switchPedagogicoSubtab('presenca');

  setTimeout(() => {
    const selTurma = document.getElementById('pres-turma-select');
    const inpData = document.getElementById('pres-data-input');
    if (selTurma) selTurma.value = aula.turma;
    if (inpData) inpData.value = dataRef;
    if (typeof renderPresencaModule === 'function') renderPresencaModule();
  }, 80);
};

/* =========================================================
   CLIQUE NOS 4 CARDS DE KPI DA VISÃO GERAL
   ========================================================= */

window.handleKpiCardClick = function (tipo = '') {
  const chave = String(tipo || '').toLowerCase();

  if (chave.includes('aluno') || chave.includes('matric')) {
    if (typeof switchTab === 'function') switchTab('secretaria');
    if (typeof switchSecretariaSubtab === 'function') switchSecretariaSubtab('alunos');
  } else if (chave.includes('turma')) {
    if (typeof switchTab === 'function') switchTab('secretaria');
    if (typeof switchSecretariaSubtab === 'function') switchSecretariaSubtab('turmas');
  } else if (chave.includes('freq') || chave.includes('presenc') || chave.includes('pedag')) {
    if (typeof switchTab === 'function') switchTab('pedagogico');
    if (typeof switchPedagogicoSubtab === 'function') switchPedagogicoSubtab('presenca');
  } else if (chave.includes('fin') || chave.includes('receita') || chave.includes('mensal') || chave.includes('pag')) {
    if (typeof switchTab === 'function') switchTab('financeiro');
    if (typeof switchFinanceiroSubtab === 'function') switchFinanceiroSubtab('mensalidades');
  } else {
    if (typeof switchTab === 'function') switchTab('secretaria');
  }
};