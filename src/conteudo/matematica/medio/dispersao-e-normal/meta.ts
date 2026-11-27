import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'dispersao-e-normal',
  titulo: 'Dispersão e distribuição normal',
  area: 'matematica',
  trilha: 'medio',
  serie: '3º ano EM',
  resumo: 'Mesma média, turmas muito diferentes: variância, desvio padrão e a curva em forma de sino.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['estatistica'],
  conexoes: ['estatistica', 'probabilidade', 'combinatoria'],
  videoUrl: null,
  fontes: [
    { titulo: 'Standard deviation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Standard_deviation' },
    { titulo: 'Variance, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Variance' },
    { titulo: 'Normal distribution, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Normal_distribution' },
    { titulo: '68–95–99.7 rule, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/68%E2%80%9395%E2%80%9399.7_rule' },
    { titulo: 'Standard score, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Standard_score' },
    { titulo: 'Galton board, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Galton_board' },
    { titulo: 'Central limit theorem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Central_limit_theorem' },
    { titulo: 'Desvio padrão, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Desvio_padr%C3%A3o' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
