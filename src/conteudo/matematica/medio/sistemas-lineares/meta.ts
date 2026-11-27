import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'sistemas-lineares',
  titulo: 'Sistemas lineares',
  area: 'matematica',
  trilha: 'medio',
  serie: '2º ano EM',
  resumo: 'Três incógnitas, três pistas: escalonamento, Cramer e quantas soluções existem.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['matrizes', 'sistemas-de-equacoes'],
  conexoes: ['matrizes', 'sistemas-de-equacoes', 'geometria-analitica'],
  videoUrl: null,
  fontes: [
    { titulo: 'System of linear equations, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/System_of_linear_equations' },
    { titulo: 'Gaussian elimination, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Gaussian_elimination' },
    { titulo: "Cramer's rule, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Cramer%27s_rule' },
    { titulo: 'The Nine Chapters on the Mathematical Art, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/The_Nine_Chapters_on_the_Mathematical_Art' },
    { titulo: "Kirchhoff's circuit laws, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Kirchhoff%27s_circuit_laws' },
    { titulo: 'Sistema de equações lineares, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Sistema_de_equa%C3%A7%C3%B5es_lineares' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
