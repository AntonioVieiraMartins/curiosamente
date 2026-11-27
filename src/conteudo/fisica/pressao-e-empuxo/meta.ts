import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'pressao-e-empuxo',
  titulo: 'Pressão e empuxo',
  area: 'fisica',
  trilha: 'fisica',
  resumo: 'Como um navio de aço de milhares de toneladas flutua?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['leis-de-newton'],
  conexoes: ['materia-e-propriedades', 'conservacao-de-energia'],
  videoUrl: null,
  fontes: [
    { titulo: 'Pressure, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pressure' },
    { titulo: "Archimedes' principle, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Archimedes%27_principle' },
    { titulo: "Pascal's law, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Pascal%27s_law' },
    { titulo: 'Atmospheric pressure, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Atmospheric_pressure' },
    { titulo: 'Evangelista Torricelli, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Evangelista_Torricelli' },
    { titulo: 'Magdeburg hemispheres, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Magdeburg_hemispheres' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
