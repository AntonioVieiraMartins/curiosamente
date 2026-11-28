import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'circulacao',
  titulo: 'Coração e circulação',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Uma bomba que não para: o caminho do sangue.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['digestao'],
  conexoes: ['respiracao', 'digestao', 'imunidade-e-vacinas'],
  videoUrl: null,
  fontes: [
    { titulo: 'Sistema linfático, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Sistema_linf%C3%A1tico' },
    { titulo: 'Circulatory system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Circulatory_system' },
    { titulo: 'Heart, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Heart' },
    { titulo: 'William Harvey, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/William_Harvey' },
    { titulo: 'Blood pressure, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Blood_pressure' },
    { titulo: 'ABO blood group system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/ABO_blood_group_system' },
    { titulo: 'Blood, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Blood' },
    { titulo: 'Capillary, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Capillary' },
    { titulo: 'Cardiac output, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cardiac_output' },
    { titulo: 'Christiaan Barnard, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Christiaan_Barnard' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
