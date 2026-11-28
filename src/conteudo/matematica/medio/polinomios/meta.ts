import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'polinomios',
  titulo: 'Polinômios',
  area: 'matematica',
  trilha: 'medio',
  serie: '3º ano EM',
  resumo: 'As contas por trás das curvas: raízes, fatores e divisão de polinômios.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['funcao-quadratica', 'equacao-2-grau'],
  conexoes: ['funcao-quadratica', 'numeros-complexos', 'combinatoria'],
  videoUrl: null,
  fontes: [
    { titulo: 'Rational root theorem (pesquisa de raízes racionais), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rational_root_theorem' },
    { titulo: 'Complex conjugate root theorem (raízes conjugadas), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Complex_conjugate_root_theorem' },
    { titulo: 'Polynomial, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Polynomial' },
    { titulo: 'Fundamental theorem of algebra, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra' },
    { titulo: 'Ruffini\'s rule, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ruffini%27s_rule' },
    { titulo: 'Polynomial remainder theorem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Polynomial_remainder_theorem' },
    { titulo: 'Vieta\'s formulas, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vieta%27s_formulas' },
    { titulo: 'Abel–Ruffini theorem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Abel%E2%80%93Ruffini_theorem' },
    { titulo: 'Taylor series, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Taylor_series' },
    { titulo: 'Polinômio, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Polin%C3%B4mio' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
