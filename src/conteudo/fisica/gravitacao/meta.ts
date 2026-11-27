import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'gravitacao',
  titulo: 'Gravitação',
  area: 'fisica',
  trilha: 'fisica',
  resumo: 'Por que a Lua não cai na Terra?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['leis-de-newton'],
  conexoes: ['trabalho-e-energia', 'lancamentos'],
  videoUrl: null,
  fontes: [
    { titulo: "Newton's law of universal gravitation, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Newton%27s_law_of_universal_gravitation' },
    { titulo: "Kepler's laws of planetary motion, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion' },
    { titulo: 'Cavendish experiment, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cavendish_experiment' },
    { titulo: 'Geostationary orbit, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Geostationary_orbit' },
    { titulo: 'International Space Station, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/International_Space_Station' },
    { titulo: 'Sputnik 1, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sputnik_1' },
    { titulo: 'Escape velocity, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Escape_velocity' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
