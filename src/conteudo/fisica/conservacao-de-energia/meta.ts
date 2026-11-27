import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'conservacao-de-energia',
  titulo: 'Conservação de energia',
  area: 'fisica',
  trilha: 'fisica',
  resumo: 'A montanha-russa e a energia que nunca some.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['trabalho-e-energia'],
  conexoes: ['trabalho-e-energia', 'exponencial'],
  videoUrl: null,
  fontes: [
    { titulo: 'Conservation of energy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Conservation_of_energy' },
    { titulo: 'Mechanical energy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Mechanical_energy' },
    { titulo: 'Perpetual motion, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Perpetual_motion' },
    { titulo: "Noether's theorem, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Noether%27s_theorem' },
    { titulo: 'Hermann von Helmholtz, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hermann_von_Helmholtz' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
