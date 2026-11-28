import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'matematica-financeira',
  titulo: 'Matemática financeira',
  area: 'matematica',
  trilha: 'medio',
  serie: '2º ano EM',
  resumo: 'Parcelado ou à vista? E o rotativo do cartão?',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['porcentagem', 'progressoes', 'exponencial'],
  conexoes: ['progressoes', 'amortizacao', 'porcentagem'],
  videoUrl: null,
  fontes: [
    { titulo: 'Present value (valor presente), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Present_value' },
    { titulo: 'Interest, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Interest' },
    { titulo: 'Compound interest, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Compound_interest' },
    { titulo: 'Time value of money, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Time_value_of_money' },
    { titulo: 'Inflation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Inflation' },
    { titulo: 'Rule of 72, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rule_of_72' },
    { titulo: 'Code of Hammurabi, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Code_of_Hammurabi' },
    { titulo: 'Jacob Bernoulli, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Jacob_Bernoulli' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
