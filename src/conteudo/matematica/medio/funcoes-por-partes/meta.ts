import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'funcoes-por-partes',
  titulo: 'Funções definidas por partes',
  area: 'matematica',
  trilha: 'medio',
  serie: '1º ano EM',
  resumo: 'Como a conta de luz e o Imposto de Renda são calculados?',
  duracaoMin: 40,
  xp: 100,
  prerequisitos: ['funcoes', 'funcao-afim', 'funcoes-modulares'],
  conexoes: ['funcoes-modulares', 'funcao-afim', 'matematica-financeira'],
  videoUrl: null,
  fontes: [
    { titulo: 'Piecewise, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Piecewise' },
    { titulo: 'Floor and ceiling functions, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Floor_and_ceiling_functions' },
    { titulo: 'Step function, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Step_function' },
    { titulo: 'Continuous function, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Continuous_function' },
    { titulo: 'Progressive tax, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Progressive_tax' },
    { titulo: 'Income tax, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Income_tax' },
    { titulo: 'Peter Gustav Lejeune Dirichlet, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Peter_Gustav_Lejeune_Dirichlet' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
