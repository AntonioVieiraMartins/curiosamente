import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'plantas-e-sementes',
  titulo: 'Plantas, flores e sementes',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Como uma semente sabe para onde crescer?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['fotossintese', 'classificacao'],
  conexoes: ['fotossintese', 'classificacao', 'hormonios'],
  videoUrl: null,
  fontes: [
    { titulo: 'Plant, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Plant' },
    { titulo: 'Flowering plant, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Flowering_plant' },
    { titulo: 'Gymnosperm, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Gymnosperm' },
    { titulo: 'Theophrastus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Theophrastus' },
    { titulo: 'Rudolf Jakob Camerarius, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rudolf_Jakob_Camerarius' },
    { titulo: 'The Power of Movement in Plants, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/The_Power_of_Movement_in_Plants' },
    { titulo: 'Auxin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Auxin' },
    { titulo: 'Judean date palm, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Judean_date_palm' },
    { titulo: 'Pollination, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pollination' },
    { titulo: 'Seed dispersal, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Seed_dispersal' },
    { titulo: 'Double fertilization, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Double_fertilization' },
    { titulo: 'Dendrochronology, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Dendrochronology' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
