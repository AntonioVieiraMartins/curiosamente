import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'congruencia',
  titulo: 'Congruência de triângulos',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: 'Quando dois triângulos são exatamente iguais?',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['angulos', 'poligonos'],
  conexoes: ['construcoes-geometricas', 'semelhanca', 'pitagoras'],
  videoUrl: null,
  fontes: [
    { titulo: 'Congruence (geometry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Congruence_(geometry)' },
    { titulo: 'Congruence of triangles, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Congruence_(geometry)#Congruence_of_triangles' },
    { titulo: 'Euclid\'s Elements, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Euclid%27s_Elements' },
    { titulo: 'Pons asinorum, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pons_asinorum' },
    { titulo: 'Thales of Miletus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Thales_of_Miletus' },
    { titulo: 'Triangulation (surveying), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Triangulation_(surveying)' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
