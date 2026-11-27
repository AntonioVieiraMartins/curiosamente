import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'amortizacao',
  titulo: 'Sistemas de amortização',
  area: 'matematica',
  trilha: 'medio',
  serie: '2º ano EM',
  resumo: 'Price ou SAC: qual financiamento custa menos?',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['matematica-financeira', 'progressoes'],
  conexoes: ['matematica-financeira', 'progressoes', 'exponencial'],
  videoUrl: null,
  fontes: [
    { titulo: 'Amortization schedule (Amortization calculator), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Amortization_calculator' },
    { titulo: 'Amortization (business), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Amortization_(business)' },
    { titulo: 'Mortgage loan, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Mortgage_loan' },
    { titulo: 'Annuity, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Annuity' },
    { titulo: 'Richard Price, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Richard_Price' },
    { titulo: 'Tabela Price, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Tabela_Price' },
    { titulo: 'Sistema Financeiro da Habitação, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Sistema_Financeiro_da_Habita%C3%A7%C3%A3o' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
