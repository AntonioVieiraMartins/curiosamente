import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'probabilidade',
  titulo: 'Probabilidade',
  area: 'matematica',
  trilha: 'medio',
  serie: '2º ano EM',
  resumo: 'Medir a chance: de dados a testes médicos, e o paradoxo do aniversário.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['combinatoria'],
  conexoes: ['combinatoria', 'monty-hall', 'estatistica'],
  videoUrl: null,
  fontes: [
    { titulo: 'Binomial distribution (distribuição binomial), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Binomial_distribution' },
    { titulo: 'Geometric probability (probabilidade geométrica), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Geometric_probability' },
    { titulo: 'Probability, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Probability' },
    { titulo: 'History of probability, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/History_of_probability' },
    { titulo: 'Conditional probability, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Conditional_probability' },
    { titulo: 'Birthday problem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Birthday_problem' },
    { titulo: 'Law of large numbers, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Law_of_large_numbers' },
    { titulo: 'Expected value, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Expected_value' },
    { titulo: 'Probabilidade, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Probabilidade' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
