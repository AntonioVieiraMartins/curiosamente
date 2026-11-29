import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'quimica-nuclear',
  titulo: 'Química nuclear',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Como uma usina tira tanta energia de poucos quilos de urânio?',
  duracaoMin: 60,
  xp: 100,
  prerequisitos: ['atomo', 'modelos-atomicos'],
  conexoes: ['atomo', 'radioatividade', 'fosseis-e-tempo', 'energia-nas-reacoes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Radioactive decay (alfa, beta, gama, meia-vida), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Radioactive_decay' },
    { titulo: 'Radioactive displacement law of Fajans and Soddy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Radioactive_displacement_law_of_Fajans_and_Soddy' },
    { titulo: 'Decay chain (série do urânio-238), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Decay_chain' },
    { titulo: 'Henri Becquerel, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Henri_Becquerel' },
    { titulo: 'Marie Curie, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Marie_Curie' },
    { titulo: 'Discovery of nuclear fission (Hahn, Strassmann, Meitner e Frisch), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Discovery_of_nuclear_fission' },
    { titulo: 'Chicago Pile-1, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chicago_Pile-1' },
    { titulo: 'Nuclear fusion, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Nuclear_fusion' },
    { titulo: 'Goiânia accident, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Goi%C3%A2nia_accident' },
    { titulo: 'Chernobyl disaster, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chernobyl_disaster' },
    { titulo: 'Angra Nuclear Power Plant, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Angra_Nuclear_Power_Plant' },
    { titulo: 'Enriched uranium, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Enriched_uranium' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
