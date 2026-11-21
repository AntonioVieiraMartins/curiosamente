import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'ciclos-da-natureza',
  titulo: 'Ciclos da água, do carbono e do nitrogênio',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Os átomos do seu corpo já passaram por outros seres.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['cadeias-alimentares'],
  conexoes: ['efeito-estufa', 'fotossintese', 'atomo'],
  videoUrl: null,
  fontes: [
    { titulo: 'Water cycle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Water_cycle' },
    { titulo: 'Carbon cycle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Carbon_cycle' },
    { titulo: 'Nitrogen cycle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Nitrogen_cycle' },
    { titulo: 'Nitrogen fixation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Nitrogen_fixation' },
    { titulo: 'Haber process, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Haber_process' },
    { titulo: 'Keeling Curve, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Keeling_Curve' },
    { titulo: 'Carbon dioxide in Earth\'s atmosphere, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Carbon_dioxide_in_Earth%27s_atmosphere' },
    { titulo: 'Water distribution on Earth, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Water_distribution_on_Earth' },
    { titulo: 'Antoine Lavoisier, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Antoine_Lavoisier' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
