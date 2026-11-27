import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'trabalho-e-energia',
  titulo: 'Trabalho e energia',
  area: 'fisica',
  trilha: 'fisica',
  resumo: 'O que gasta energia: empurrar a parede ou subir a escada?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['leis-de-newton'],
  conexoes: ['conservacao-de-energia', 'gravitacao'],
  videoUrl: null,
  fontes: [
    { titulo: 'Work (physics), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Work_(physics)' },
    { titulo: 'Kinetic energy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Kinetic_energy' },
    { titulo: 'Potential energy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Potential_energy' },
    { titulo: 'Power (physics), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Power_(physics)' },
    { titulo: 'James Prescott Joule, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/James_Prescott_Joule' },
    { titulo: 'James Watt, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/James_Watt' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
