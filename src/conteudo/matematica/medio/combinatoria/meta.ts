import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'combinatoria',
  titulo: 'Análise combinatória',
  area: 'matematica',
  trilha: 'medio',
  serie: '2º ano EM',
  resumo: 'Contar sem listar: senhas, placas, times e loterias.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['contagem'],
  conexoes: ['probabilidade', 'polinomios', 'pensamento-computacional'],
  videoUrl: null,
  fontes: [
    { titulo: 'Combinatorics, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Combinatorics' },
    { titulo: 'Permutation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Permutation' },
    { titulo: 'Combination, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Combination' },
    { titulo: "Pascal's triangle, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Pascal%27s_triangle' },
    { titulo: 'Binomial theorem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Binomial_theorem' },
    { titulo: 'Análise combinatória, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/An%C3%A1lise_combinat%C3%B3ria' },
    { titulo: 'Mega-Sena, Caixa Econômica Federal', url: 'https://loterias.caixa.gov.br/Paginas/Mega-Sena.aspx' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
