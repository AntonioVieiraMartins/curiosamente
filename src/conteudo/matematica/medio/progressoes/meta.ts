import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'progressoes',
  titulo: 'Progressões (PA e PG)',
  area: 'matematica',
  trilha: 'medio',
  serie: '1º ano EM',
  resumo: 'Gauss somando de 1 a 100 num instante.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['funcao-afim', 'exponencial', 'potencias'],
  conexoes: ['matematica-financeira', 'exponencial', 'funcao-afim'],
  videoUrl: null,
  fontes: [
    { titulo: 'Arithmetic progression, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Arithmetic_progression' },
    { titulo: 'Geometric progression, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Geometric_progression' },
    { titulo: 'Geometric series, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Geometric_series' },
    { titulo: 'Carl Friedrich Gauss, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss' },
    { titulo: 'Wheat and chessboard problem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Wheat_and_chessboard_problem' },
    { titulo: 'Rhind Mathematical Papyrus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
