import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'matrizes',
  titulo: 'Matrizes',
  area: 'matematica',
  trilha: 'medio',
  serie: '2º ano EM',
  resumo: 'Tabelas de números que guardam imagens, giram figuras e resolvem sistemas.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['sistemas-de-equacoes'],
  conexoes: ['sistemas-lineares', 'vetores', 'binario'],
  videoUrl: null,
  fontes: [
    { titulo: 'Matrix (mathematics), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Matrix_(mathematics)' },
    { titulo: 'Matrix multiplication, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Matrix_multiplication' },
    { titulo: 'Determinant, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Determinant' },
    { titulo: 'Invertible matrix, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Invertible_matrix' },
    { titulo: 'Kernel (image processing), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Kernel_(image_processing)' },
    { titulo: 'History of matrices, MacTutor (Univ. de St Andrews)', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Matrices_and_determinants/' },
    { titulo: 'Matriz, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Matriz_(matem%C3%A1tica)' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
