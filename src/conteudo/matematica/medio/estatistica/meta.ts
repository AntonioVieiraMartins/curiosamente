import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'estatistica',
  titulo: 'Estatística',
  area: 'matematica',
  trilha: 'medio',
  serie: '3º ano EM',
  resumo: 'Pesquisa eleitoral, margem de erro e gráficos que enganam.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['graficos-e-pesquisas', 'probabilidade'],
  conexoes: ['dispersao-e-normal', 'probabilidade', 'graficos-e-pesquisas'],
  videoUrl: null,
  fontes: [
    { titulo: 'Box plot (gráfico de caixa), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Box_plot' },
    { titulo: 'Quartile (quartis), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Quartile' },
    { titulo: 'Stem-and-leaf display (ramo e folhas), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Stem-and-leaf_display' },
    { titulo: 'Statistics, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Statistics' },
    { titulo: 'History of statistics, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/History_of_statistics' },
    { titulo: 'Margin of error, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Margin_of_error' },
    { titulo: 'Sampling (statistics), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sampling_(statistics)' },
    { titulo: 'Misleading graph, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Misleading_graph' },
    { titulo: 'Histogram, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Histogram' },
    { titulo: 'Estatística, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Estat%C3%ADstica' },
    { titulo: 'Pesquisas eleitorais, Tribunal Superior Eleitoral', url: 'https://www.tse.jus.br/' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
