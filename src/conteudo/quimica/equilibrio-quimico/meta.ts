import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'equilibrio-quimico',
  titulo: 'Equilíbrio químico',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Quando a reação para de mudar, mas não para de acontecer.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['velocidade-das-reacoes', 'solucoes-e-concentracao'],
  conexoes: ['ph', 'respiracao', 'gases'],
  videoUrl: null,
  fontes: [
    { titulo: 'Chemical equilibrium, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chemical_equilibrium' },
    { titulo: 'Dynamic equilibrium, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Dynamic_equilibrium_(chemistry)' },
    { titulo: 'Equilibrium constant, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Equilibrium_constant' },
    { titulo: 'Law of mass action, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Law_of_mass_action' },
    { titulo: 'Le Chatelier\'s principle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Le_Chatelier%27s_principle' },
    { titulo: 'Claude Louis Berthollet, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Claude_Louis_Berthollet' },
    { titulo: 'Haber process, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Haber_process' },
    { titulo: 'Fritz Haber, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fritz_Haber' },
    { titulo: 'Dinitrogen tetroxide, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Dinitrogen_tetroxide' },
    { titulo: 'Speleothem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Speleothem' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
