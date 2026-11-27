import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'equacao-2-grau',
  titulo: 'Equação do 2º grau',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '9º ano',
  resumo: 'O quadrado que os babilônios completavam.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['produtos-notaveis', 'raizes', 'equacoes-1-grau'],
  conexoes: ['funcao-quadratica', 'produtos-notaveis', 'pitagoras'],
  videoUrl: null,
  fontes: [
    { titulo: 'Quadratic equation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Quadratic_equation' },
    { titulo: 'Completing the square, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Completing_the_square' },
    { titulo: 'Quadratic formula, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Quadratic_formula' },
    { titulo: 'Vieta\'s formulas, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vieta%27s_formulas' },
    { titulo: 'Al-Khwarizmi, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Muhammad_ibn_Musa_al-Khwarizmi' },
    { titulo: 'Brahmagupta, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Brahmagupta' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 9º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
