import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'reacoes-organicas',
  titulo: 'Reações orgânicas',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Como a gordura vira sabão e o vinho vira vinagre?',
  duracaoMin: 65,
  xp: 100,
  prerequisitos: ['funcoes-organicas', 'reacoes-quimicas'],
  conexoes: ['funcoes-organicas', 'isomeria', 'polimeros', 'combustiveis', 'oxirreducao-e-pilhas'],
  videoUrl: null,
  fontes: [
    { titulo: 'Organic reaction (substituição, adição, eliminação, oxirredução), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Organic_reaction' },
    { titulo: "Markovnikov's rule, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Markovnikov%27s_rule' },
    { titulo: 'Fischer–Speier esterification, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fischer%E2%80%93Speier_esterification' },
    { titulo: 'Saponification, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Saponification' },
    { titulo: 'Michel Eugène Chevreul, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Michel_Eug%C3%A8ne_Chevreul' },
    { titulo: 'Margarine (Mège-Mouriès e a hidrogenação), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Margarine' },
    { titulo: 'Paul Sabatier (hidrogenação com níquel), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Paul_Sabatier_(chemist)' },
    { titulo: 'Breathalyzer (Borkenstein e o dicromato), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Breathalyzer' },
    { titulo: 'Biodiesel (transesterificação e o motor de Diesel), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Biodiesel' },
    { titulo: 'Electrophilic aromatic substitution, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Electrophilic_aromatic_substitution' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
