import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'cadeias-alimentares',
  titulo: 'Cadeias e teias alimentares',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Quem come quem, e o que acontece quando um some.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['fotossintese'],
  conexoes: ['populacoes', 'ciclos-da-natureza', 'respiracao-celular'],
  videoUrl: null,
  fontes: [
    { titulo: 'Food chain, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Food_chain' },
    { titulo: 'Food web, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Food_web' },
    { titulo: 'Trophic level, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Trophic_level' },
    { titulo: 'Ecological pyramid, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ecological_pyramid' },
    { titulo: 'Trophic cascade, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Trophic_cascade' },
    { titulo: 'Wolves in Yellowstone, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Wolves_in_Yellowstone' },
    { titulo: 'Biomagnification, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Biomagnification' },
    { titulo: 'Silent Spring, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Silent_Spring' },
    { titulo: 'Raymond Lindeman, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Raymond_Lindeman' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
