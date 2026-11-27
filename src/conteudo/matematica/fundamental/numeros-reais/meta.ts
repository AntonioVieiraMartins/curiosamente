import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'numeros-reais',
  titulo: 'Números reais e irracionais',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '9º ano',
  resumo: 'Um número que nunca termina e nunca se repete.',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['raizes', 'fracoes'],
  conexoes: ['raizes', 'equacao-2-grau', 'pitagoras', 'circunferencia-e-pi'],
  videoUrl: null,
  fontes: [
    { titulo: 'Irrational number, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Irrational_number' },
    { titulo: 'Hippasus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hippasus' },
    { titulo: 'Square root of 2, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Square_root_of_2' },
    { titulo: 'Real number, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Real_number' },
    { titulo: 'Repeating decimal, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Repeating_decimal' },
    { titulo: 'Interval (mathematics), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Interval_(mathematics)' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 9º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
