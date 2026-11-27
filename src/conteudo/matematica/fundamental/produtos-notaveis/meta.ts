import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'produtos-notaveis',
  titulo: 'Produtos notáveis e fatoração',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: '(a + b)² montado com quadrados recortados.',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['expressoes-algebricas', 'potencias'],
  conexoes: ['equacao-2-grau', 'funcao-quadratica', 'raizes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Binomial theorem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Binomial_theorem' },
    { titulo: 'Difference of two squares, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Difference_of_two_squares' },
    { titulo: 'Factorization, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Factorization' },
    { titulo: 'Fermat\'s factorization method, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fermat%27s_factorization_method' },
    { titulo: 'Euclid\'s Elements (Livro II), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Euclid%27s_Elements' },
    { titulo: 'Pascal\'s triangle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pascal%27s_triangle' },
    { titulo: 'Completing the square, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Completing_the_square' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
