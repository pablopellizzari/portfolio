import studyDashboard from '../assets/studyblocks-painel.webp'
import studyCompact from '../assets/studyblocks-compacto.webp'
import studyWidget from '../assets/studyblocks-widget.webp'
import adoptionCatalog from '../assets/adota-catalogo.png'
import adoptionLogin from '../assets/adota-login.png'

export const github = 'https://github.com/pablopellizzari'

export const featuredProjects = [
  {
    title: 'Studyblocks',
    category: 'Aplicativo desktop',
    description: 'Organize os estudos em blocos de foco, acompanhe seu desempenho por matéria e registre questões no caderno de erros.',
    tags: ['React', 'Electron', 'SQLite'],
    repository: 'studyblocks-projeto-integrador',
    theme: 'study',
    screenshots: [
      { src: studyDashboard, alt: 'Painel do Studyblocks com temporizador, matérias e planejamento do dia', caption: 'Painel de estudos' },
      { src: studyCompact, alt: 'Temporizador de foco e controles da sessão no modo compacto', caption: 'Modo compacto' },
      { src: studyWidget, alt: 'Mascote Lia com o temporizador de foco no widget da área de trabalho', caption: 'Widget de foco' },
    ],
  },
  {
    title: 'Adota+',
    category: 'Plataforma web',
    description: 'Uma plataforma para ajudar ONGs de proteção animal a gerenciar suas atividades e aproximar animais de potenciais adotantes.',
    tags: ['Adoção animal', 'Gestão de ONGs'],
    repository: 'AdotaMais',
    theme: 'adoption',
    screenshots: [
      { src: adoptionCatalog, alt: 'Catálogo do Adota+ com busca, filtros e cartões de animais de exemplo', caption: 'Catálogo com dados de demonstração' },
      { src: adoptionLogin, alt: 'Tela de login do Adota+ com acesso para usuários e ONGs', caption: 'Tela de login' },
    ],
  },
  {
    title: 'Projeto de traduções',
    category: 'Tradução',
    theme: 'translation',
  },
]

export const repositories = [
  { title: 'Automação com Cypress', repository: 'automacao-cypress' },
  { title: 'Identificação de ameaças com STRIDE', repository: 'STRIDE-threat-identification' },
  { title: 'Organo', repository: 'Organo-Alura', demo: 'https://organo-alura-eight-phi.vercel.app/' },
  { title: 'Culturama', repository: 'pagina-de-formulario' },
  { title: 'Gestor de produtos', repository: 'gestor-produtos' },
  { title: 'Atividade CRUD', repository: 'atividade-crud' },
  { title: 'Video Platform', repository: 'video-platform' },
  { title: 'Runts', repository: 'Runts' },
]
