import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'geometria-de-posicao',
  titulo: 'Geometria de posição',
  area: 'matematica',
  trilha: 'medio',
  serie: '2º ano EM',
  resumo: 'Por que uma mesa de três pés nunca balança?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['angulos', 'poligonos'],
  conexoes: ['geometria-espacial', 'angulos', 'pitagoras', 'trigonometria', 'combinatoria'],
  videoUrl: null,
  fontes: [
    { titulo: "Euclid's Elements (definições, postulados e o quinto postulado), Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Euclid%27s_Elements' },
    { titulo: 'Parallel postulate, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Parallel_postulate' },
    { titulo: "Hilbert's axioms (noções primitivas), Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Hilbert%27s_axioms' },
    { titulo: 'Skew lines (retas reversas e distância entre elas), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Skew_lines' },
    { titulo: 'Non-Euclidean geometry (Gauss, Bolyai, Lobachevsky), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Non-Euclidean_geometry' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática no Ensino Médio', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/matematica-e-suas-tecnologias' },
  ],
}

export default meta
