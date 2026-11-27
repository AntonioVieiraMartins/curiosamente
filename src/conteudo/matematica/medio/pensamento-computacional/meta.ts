import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'pensamento-computacional',
  titulo: 'Pensamento computacional',
  area: 'matematica',
  trilha: 'medio',
  serie: '3º ano EM',
  resumo: 'Ensinar um robô a achar o caminho: algoritmos, fluxogramas, laços e eficiência.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['progressoes'],
  conexoes: ['binario', 'combinatoria', 'progressoes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Computational thinking, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Computational_thinking' },
    { titulo: 'Algorithm, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Algorithm' },
    { titulo: 'Euclidean algorithm, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Euclidean_algorithm' },
    { titulo: 'Binary search, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Binary_search_algorithm' },
    { titulo: 'Bubble sort, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Bubble_sort' },
    { titulo: 'Tower of Hanoi, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Tower_of_Hanoi' },
    { titulo: 'Collatz conjecture, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Collatz_conjecture' },
    { titulo: 'Ada Lovelace, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ada_Lovelace' },
    { titulo: 'Pensamento computacional, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Pensamento_computacional' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Computação', url: 'http://basenacionalcomum.mec.gov.br/' },
  ],
}

export default meta
