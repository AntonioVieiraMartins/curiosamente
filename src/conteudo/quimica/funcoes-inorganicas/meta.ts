import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'funcoes-inorganicas',
  titulo: 'Ácidos, bases e sais',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'O suco de repolho que muda de cor.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['ligacoes-quimicas', 'tabela-periodica'],
  conexoes: ['ph', 'digestao', 'reacoes-quimicas'],
  videoUrl: null,
  fontes: [
    { titulo: 'Acid, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Acid' },
    { titulo: 'Base (chemistry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Base_(chemistry)' },
    { titulo: 'Salt (chemistry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Salt_(chemistry)' },
    { titulo: 'Acid–base reaction, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Acid%E2%80%93base_reaction' },
    { titulo: 'Svante Arrhenius, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Svante_Arrhenius' },
    { titulo: 'Brønsted–Lowry acid–base theory, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Br%C3%B8nsted%E2%80%93Lowry_acid%E2%80%93base_theory' },
    { titulo: 'pH indicator, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/PH_indicator' },
    { titulo: 'Robert Boyle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Robert_Boyle' },
    { titulo: 'Oxide, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Oxide' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
