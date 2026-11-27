import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'funcoes-modulares',
  titulo: 'Funções modulares',
  area: 'matematica',
  trilha: 'medio',
  serie: '1º ano EM',
  resumo: 'A distância não tem sinal: o valor absoluto.',
  duracaoMin: 40,
  xp: 100,
  prerequisitos: ['funcoes', 'funcao-afim', 'inequacoes'],
  conexoes: ['funcoes-por-partes', 'funcao-quadratica', 'geometria-analitica'],
  videoUrl: null,
  fontes: [
    { titulo: 'Absolute value, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Absolute_value' },
    { titulo: 'Karl Weierstrass, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Karl_Weierstrass' },
    { titulo: 'Jean-Robert Argand, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Jean-Robert_Argand' },
    { titulo: 'Triangle inequality, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Triangle_inequality' },
    { titulo: 'Engineering tolerance, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Engineering_tolerance' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
