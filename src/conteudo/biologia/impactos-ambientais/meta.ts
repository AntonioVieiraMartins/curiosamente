import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'impactos-ambientais',
  titulo: 'Impactos ambientais e sustentabilidade',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'O que muda quando uma cidade inteira recicla.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['efeito-estufa'],
  conexoes: ['biomas-do-brasil', 'tabelas-e-graficos', 'ciclos-da-natureza'],
  videoUrl: null,
  fontes: [
    { titulo: 'Sustainable development, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sustainable_development' },
    { titulo: 'Our Common Future (Relatório Brundtland), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Our_Common_Future' },
    { titulo: 'Montreal Protocol, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Montreal_Protocol' },
    { titulo: 'Ozone depletion, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ozone_depletion' },
    { titulo: 'Sustainable Development Goals, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sustainable_Development_Goals' },
    { titulo: 'Waste hierarchy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Waste_hierarchy' },
    { titulo: 'Eutrophication, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Eutrophication' },
    { titulo: 'Ecological footprint, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ecological_footprint' },
    { titulo: 'Life-cycle greenhouse gas emissions of energy sources, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Life-cycle_greenhouse_gas_emissions_of_energy_sources' },
    { titulo: 'Lei nº 12.305/2010 (Política Nacional de Resíduos Sólidos), Planalto', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
