import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'numeros-complexos',
  titulo: 'Números complexos',
  area: 'matematica',
  trilha: 'medio',
  serie: '3º ano EM',
  resumo: 'A raiz de −1 existe e serve para girar, medir ondas e desenhar fractais.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['polinomios', 'ciclo-trigonometrico'],
  conexoes: ['polinomios', 'ciclo-trigonometrico', 'fractais-e-pavimentacoes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Complex number, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Complex_number' },
    { titulo: 'Imaginary unit, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Imaginary_unit' },
    { titulo: 'Complex plane, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Complex_plane' },
    { titulo: "De Moivre's formula, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/De_Moivre%27s_formula' },
    { titulo: "Euler's formula, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Euler%27s_formula' },
    { titulo: 'Root of unity, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Root_of_unity' },
    { titulo: 'Número complexo, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/N%C3%BAmero_complexo' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
