import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'raizes',
  titulo: 'Raízes',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: 'Qual número vezes ele mesmo dá 2?',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['potencias'],
  conexoes: ['pitagoras', 'numeros-reais', 'equacao-2-grau'],
  videoUrl: null,
  fontes: [
    { titulo: 'Rationalisation (racionalização de denominadores), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rationalisation_(mathematics)' },
    { titulo: 'Exponentiation: rational exponents (expoentes fracionários), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Exponentiation#Rational_exponents' },
    { titulo: 'Square root, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Square_root' },
    { titulo: 'YBC 7289, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/YBC_7289' },
    { titulo: 'Methods of computing square roots (método babilônico), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Methods_of_computing_square_roots' },
    { titulo: 'Square root of 2, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Square_root_of_2' },
    { titulo: 'Cube root, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cube_root' },
    { titulo: 'Nth root, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Nth_root' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
