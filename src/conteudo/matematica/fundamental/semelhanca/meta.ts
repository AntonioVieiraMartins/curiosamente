import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'semelhanca',
  titulo: 'Semelhança e Teorema de Tales',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '9º ano',
  resumo: 'Medir uma pirâmide pela sombra.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['razao-e-proporcao', 'angulos', 'poligonos'],
  conexoes: ['trigonometria', 'pitagoras', 'razao-e-proporcao', 'congruencia'],
  videoUrl: null,
  fontes: [
    { titulo: 'Similarity (geometry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Similarity_(geometry)' },
    { titulo: 'Intercept theorem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Intercept_theorem' },
    { titulo: 'Thales of Miletus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Thales_of_Miletus' },
    { titulo: 'Eratosthenes, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Eratosthenes' },
    { titulo: 'Triangulation (surveying), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Triangulation_(surveying)' },
    { titulo: 'Square-cube law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Square%E2%80%93cube_law' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 9º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
