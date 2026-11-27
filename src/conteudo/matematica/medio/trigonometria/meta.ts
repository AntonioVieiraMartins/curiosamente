import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'trigonometria',
  titulo: 'Trigonometria',
  area: 'matematica',
  trilha: 'medio',
  serie: '1º ano EM',
  resumo: 'A altura de um prédio medida pela sombra.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['pitagoras', 'semelhanca'],
  conexoes: ['ciclo-trigonometrico', 'geometria-analitica', 'vetores'],
  videoUrl: null,
  fontes: [
    { titulo: 'Trigonometry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Trigonometry' },
    { titulo: 'History of trigonometry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/History_of_trigonometry' },
    { titulo: 'Hipparchus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hipparchus' },
    { titulo: 'Eratosthenes, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Eratosthenes' },
    { titulo: 'Law of cosines, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Law_of_cosines' },
    { titulo: 'Law of sines, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Law_of_sines' },
    { titulo: 'Trigonometria, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Trigonometria' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
