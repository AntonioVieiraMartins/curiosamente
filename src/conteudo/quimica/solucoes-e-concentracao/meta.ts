import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'solucoes-e-concentracao',
  titulo: 'Soluções e concentração',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Quanto sal tem no soro? Contas de misturas.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['misturas-e-separacao', 'mol'],
  conexoes: ['porcentagem', 'razao-e-proporcao', 'membrana-e-osmose'],
  videoUrl: null,
  fontes: [
    { titulo: 'Solution (chemistry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Solution_(chemistry)' },
    { titulo: 'Solubility, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Solubility' },
    { titulo: 'Solubility table, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Solubility_table' },
    { titulo: 'Concentration, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Concentration' },
    { titulo: 'Molar concentration, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Molar_concentration' },
    { titulo: 'Saline (medicine), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Saline_(medicine)' },
    { titulo: 'Oral rehydration therapy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Oral_rehydration_therapy' },
    { titulo: 'Dilip Mahalanabis, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Dilip_Mahalanabis' },
    { titulo: 'Colligative properties, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Colligative_properties' },
    { titulo: 'Parts-per notation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Parts-per_notation' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
