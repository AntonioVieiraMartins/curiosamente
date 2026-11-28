import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'ph',
  titulo: 'pH',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Do limão ao sabão: uma escala que usa logaritmo.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['funcoes-inorganicas', 'logaritmo'],
  conexoes: ['logaritmo', 'funcoes-inorganicas', 'respiracao'],
  videoUrl: null,
  fontes: [
    { titulo: 'PH, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/PH' },
    { titulo: 'Søren Peter Lauritz Sørensen, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/S%C3%B8ren_Peter_Lauritz_S%C3%B8rensen' },
    { titulo: 'Arnold Orville Beckman, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Arnold_Orville_Beckman' },
    { titulo: 'Self-ionization of water, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Self-ionization_of_water' },
    { titulo: 'Buffer solution, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Buffer_solution' },
    { titulo: 'Acid–base homeostasis, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Acid%E2%80%93base_homeostasis' },
    { titulo: 'Ocean acidification, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ocean_acidification' },
    { titulo: 'Hydrangea, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hydrangea' },
    { titulo: 'Acid rain, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Acid_rain' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
