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
    { id: 'USR-001', nome: 'Gestão Geral Peniel', login: 'gestao@peniel.edu.br', cpf: '000.000.000-00', senha: '123', perfil: 'gestao', ativo: true },
    { id: 'USR-002', nome: 'Prof. Mariana Silva', login: 'professor@peniel.edu.br', cpf: '111.111.111-11', senha: '123', perfil: 'professor', turmasAtribuidas: ['1º Ano Fund. I', '5º Ano Fund. I'], disciplinasAtribuidas: ['Matemática', 'Português'], ativo: true },
    { id: 'USR-003', nome: 'Portaria Peniel', login: 'portaria@peniel.edu.br', cpf: '222.222.222-22', senha: '123', perfil: 'portaria', ativo: true },
    { id: 'USR-004', nome: 'Mariana Souza Silva (Resp. Lucas)', login: 'pais@peniel.edu.br', cpf: '333.333.333-33', senha: '123', perfil: 'pais', alunosVinculadosIds: ['A-101'], ativo: true }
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