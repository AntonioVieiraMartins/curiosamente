import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'sistemas-de-equacoes',
  titulo: 'Sistemas de equações',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: 'Dois planos de celular: qual compensa?',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['equacoes-1-grau', 'plano-cartesiano'],
  conexoes: ['funcao-afim', 'sistemas-lineares', 'equacoes-1-grau'],
  videoUrl: null,
  fontes: [
    { titulo: 'System of linear equations, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/System_of_linear_equations' },
    { titulo: 'Substitution method, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Substitution_method' },
    { titulo: 'Gaussian elimination, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Gaussian_elimination' },
    { titulo: 'The Nine Chapters on the Mathematical Art, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/The_Nine_Chapters_on_the_Mathematical_Art' },
    { titulo: 'Sunzi Suanjing, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sunzi_Suanjing' },
    { titulo: 'Cartesian coordinate system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cartesian_coordinate_system' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
