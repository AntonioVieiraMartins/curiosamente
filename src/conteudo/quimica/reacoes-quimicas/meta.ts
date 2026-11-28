import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'reacoes-quimicas',
  titulo: 'Reações químicas',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Como saber que algo se transformou de verdade?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['materia-e-propriedades', 'ligacoes-quimicas'],
  conexoes: ['balanceamento', 'funcoes-inorganicas', 'fotossintese'],
  videoUrl: null,
  fontes: [
    { titulo: 'Chemical reaction, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chemical_reaction' },
    { titulo: 'Chemical equation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chemical_equation' },
    { titulo: 'Conservation of mass, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Conservation_of_mass' },
    { titulo: 'Antoine Lavoisier, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Antoine_Lavoisier' },
    { titulo: 'Marie-Anne Paulze Lavoisier, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Marie-Anne_Paulze_Lavoisier' },
    { titulo: 'Phlogiston theory, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Phlogiston_theory' },
    { titulo: 'Law of definite proportions, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Law_of_definite_proportions' },
    { titulo: 'Reactivity series, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Reactivity_series' },
    { titulo: 'Precipitation (chemistry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Precipitation_(chemistry)' },
    { titulo: 'Combustion, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Combustion' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
