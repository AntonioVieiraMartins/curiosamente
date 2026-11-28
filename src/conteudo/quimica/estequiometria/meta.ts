import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'estequiometria',
  titulo: 'Estequiometria: a receita das reações',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Quanto de cada ingrediente para o bolo químico?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['balanceamento', 'mol'],
  conexoes: ['razao-e-proporcao', 'mol', 'solucoes-e-concentracao'],
  videoUrl: null,
  fontes: [
    { titulo: 'Stoichiometry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Stoichiometry' },
    { titulo: 'Jeremias Benjamin Richter, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Jeremias_Benjamin_Richter' },
    { titulo: 'Gay-Lussac\'s law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Gay-Lussac%27s_law' },
    { titulo: 'Joseph Louis Gay-Lussac, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Joseph_Louis_Gay-Lussac' },
    { titulo: 'Amedeo Avogadro, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Amedeo_Avogadro' },
    { titulo: 'Limiting reagent, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Limiting_reagent' },
    { titulo: 'Yield (chemistry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Yield_(chemistry)' },
    { titulo: 'Molar volume, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Molar_volume' },
    { titulo: 'Airbag, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Airbag' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
