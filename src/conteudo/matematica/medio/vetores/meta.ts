import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'vetores',
  titulo: 'Vetores',
  area: 'matematica',
  trilha: 'medio',
  serie: '3º ano EM',
  resumo: 'Setas com tamanho e direção: ventos, forças e jogos.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['geometria-analitica', 'trigonometria'],
  conexoes: ['geometria-analitica', 'trigonometria', 'matrizes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Euclidean vector, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Euclidean_vector' },
    { titulo: 'Dot product, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Dot_product' },
    { titulo: 'Parallelogram law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Parallelogram_law' },
    { titulo: 'Vector projection, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vector_projection' },
    { titulo: 'Vector calculus, Wikipedia em inglês (história)', url: 'https://en.wikipedia.org/wiki/Vector_calculus' },
    { titulo: 'Vetor (matemática), Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Vetor_(matem%C3%A1tica)' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
