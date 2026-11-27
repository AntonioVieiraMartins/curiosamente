import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'secoes-conicas',
  titulo: 'Seções cônicas',
  area: 'matematica',
  trilha: 'medio',
  serie: '3º ano EM',
  resumo: 'Elipse, parábola e hipérbole saem de um cone cortado.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['geometria-analitica', 'funcao-quadratica'],
  conexoes: ['geometria-analitica', 'funcao-quadratica', 'vetores'],
  videoUrl: null,
  fontes: [
    { titulo: 'Conic section, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Conic_section' },
    { titulo: 'Ellipse, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ellipse' },
    { titulo: 'Parabola, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Parabola' },
    { titulo: 'Hyperbola, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hyperbola' },
    { titulo: 'Apollonius of Perga, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Apollonius_of_Perga' },
    { titulo: 'Menaechmus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Menaechmus' },
    { titulo: "Kepler's laws of planetary motion, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion' },
    { titulo: 'Cônica, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/C%C3%B4nica' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
