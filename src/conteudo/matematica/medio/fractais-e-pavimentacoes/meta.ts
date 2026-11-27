import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'fractais-e-pavimentacoes',
  titulo: 'Fractais e pavimentações',
  area: 'matematica',
  trilha: 'medio',
  serie: '3º ano EM',
  resumo: 'Uma figura que se repete em todas as escalas.',
  duracaoMin: 45,
  xp: 100,
  prerequisitos: ['progressoes', 'poligonos'],
  conexoes: ['progressoes', 'numeros-complexos', 'poligonos'],
  videoUrl: null,
  fontes: [
    { titulo: 'Fractal, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fractal' },
    { titulo: 'Benoît Mandelbrot, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Beno%C3%AEt_Mandelbrot' },
    { titulo: 'Koch snowflake, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Koch_snowflake' },
    { titulo: 'Sierpiński triangle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sierpi%C5%84ski_triangle' },
    { titulo: 'Fractal dimension, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fractal_dimension' },
    { titulo: 'Mandelbrot set, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Mandelbrot_set' },
    { titulo: 'Tessellation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Tessellation' },
    { titulo: 'Penrose tiling, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Penrose_tiling' },
    { titulo: 'Fractal, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Fractal' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, ensino médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica' },
  ],
}

export default meta
