import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'propriedades-coligativas',
  titulo: 'Propriedades coligativas',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Por que se joga sal no gelo das estradas?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['solucoes-e-concentracao', 'estados-da-materia'],
  conexoes: ['solucoes-e-concentracao', 'membrana-e-osmose', 'estados-da-materia', 'gases'],
  videoUrl: null,
  fontes: [
    { titulo: 'Colligative properties, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Colligative_properties' },
    { titulo: 'Vapor pressure, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vapor_pressure' },
    { titulo: "Raoult's law (François-Marie Raoult), Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Raoult%27s_law' },
    { titulo: 'Freezing-point depression (constante crioscópica da água 1,86), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Freezing-point_depression' },
    { titulo: 'Boiling-point elevation (constante ebulioscópica da água 0,512), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Boiling-point_elevation' },
    { titulo: 'Osmotic pressure (Van t Hoff, Pfeffer), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Osmotic_pressure' },
    { titulo: "Van 't Hoff factor, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Van_%27t_Hoff_factor' },
    { titulo: 'Reverse osmosis (dessalinização), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Reverse_osmosis' },
    { titulo: 'Antifreeze protein (peixes da Antártida), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Antifreeze_protein' },
    { titulo: 'Saline (medicine): soro fisiológico a 0,9%, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Saline_(medicine)' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
