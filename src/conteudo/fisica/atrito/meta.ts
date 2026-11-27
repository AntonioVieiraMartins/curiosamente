import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'atrito',
  titulo: 'Força de atrito',
  area: 'fisica',
  trilha: 'fisica',
  resumo: 'Sem atrito, você não conseguiria andar.',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['leis-de-newton'],
  conexoes: ['gravitacao', 'trabalho-e-energia'],
  videoUrl: null,
  fontes: [
    { titulo: 'Friction, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Friction' },
    { titulo: 'Terminal velocity, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Terminal_velocity' },
    { titulo: 'Guillaume Amontons, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Guillaume_Amontons' },
    { titulo: 'Charles-Augustin de Coulomb, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Charles-Augustin_de_Coulomb' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
