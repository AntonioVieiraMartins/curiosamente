import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'notacao-cientifica',
  titulo: 'Notação científica',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: 'Do átomo à galáxia em potências de 10.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['potencias'],
  conexoes: ['logaritmo', 'mol', 'raizes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Scientific notation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Scientific_notation' },
    { titulo: 'Order of magnitude, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Order_of_magnitude' },
    { titulo: 'Metric prefix, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Metric_prefix' },
    { titulo: 'The Sand Reckoner (Arquimedes), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/The_Sand_Reckoner' },
    { titulo: 'Powers of Ten (filme, 1977), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Powers_of_Ten_(film)' },
    { titulo: 'Speed of light, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Speed_of_light' },
    { titulo: 'Light-year, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Light-year' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
