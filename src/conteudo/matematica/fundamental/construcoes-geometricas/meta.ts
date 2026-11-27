import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'construcoes-geometricas',
  titulo: 'Construções com régua e compasso',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: 'Desenhar um hexágono perfeito só com um compasso.',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['angulos', 'poligonos'],
  conexoes: ['congruencia', 'poligonos', 'circunferencia-e-pi'],
  videoUrl: null,
  fontes: [
    { titulo: 'Compass-and-straightedge construction, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Compass-and-straightedge_construction' },
    { titulo: 'Euclid\'s Elements, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Euclid%27s_Elements' },
    { titulo: 'Bisection, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Bisection' },
    { titulo: 'Angle trisection, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Angle_trisection' },
    { titulo: 'Doubling the cube, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Doubling_the_cube' },
    { titulo: 'Squaring the circle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Squaring_the_circle' },
    { titulo: 'Constructible polygon, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Constructible_polygon' },
    { titulo: 'Mohr–Mascheroni theorem, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Mohr%E2%80%93Mascheroni_theorem' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
