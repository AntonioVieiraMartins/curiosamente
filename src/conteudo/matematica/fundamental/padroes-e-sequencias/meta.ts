import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'padroes-e-sequencias',
  titulo: 'Padrões e sequências',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: 'Qual é o próximo número? E o centésimo?',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['expressoes-algebricas', 'potencias'],
  conexoes: ['progressoes', 'equacoes-1-grau', 'funcao-afim'],
  videoUrl: null,
  fontes: [
    { titulo: 'Sequence, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sequence' },
    { titulo: 'Arithmetic progression, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Arithmetic_progression' },
    { titulo: 'Geometric progression, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Geometric_progression' },
    { titulo: 'Fibonacci sequence, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fibonacci_sequence' },
    { titulo: 'Triangular number, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Triangular_number' },
    { titulo: 'Carl Friedrich Gauss, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss' },
    { titulo: 'Dividing a circle into areas, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Dividing_a_circle_into_areas' },
    { titulo: 'Collatz conjecture, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Collatz_conjecture' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
