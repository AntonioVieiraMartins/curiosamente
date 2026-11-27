import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'graficos-e-pesquisas',
  titulo: 'Gráficos e pesquisas',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '9º ano',
  resumo: 'Como montar uma pesquisa que não engana.',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['estatistica-basica', 'porcentagem'],
  conexoes: ['estatistica', 'estatistica-basica', 'probabilidade-simples'],
  videoUrl: null,
  fontes: [
    { titulo: 'Sampling (statistics), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sampling_(statistics)' },
    { titulo: 'Margin of error, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Margin_of_error' },
    { titulo: 'William Playfair, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/William_Playfair' },
    { titulo: 'Histogram, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Histogram' },
    { titulo: 'The Literary Digest, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/The_Literary_Digest' },
    { titulo: 'Misleading graph, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Misleading_graph' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 9º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
