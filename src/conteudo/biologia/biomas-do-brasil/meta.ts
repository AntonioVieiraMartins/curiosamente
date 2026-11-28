import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'biomas-do-brasil',
  titulo: 'Biomas do Brasil',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Amazônia, Cerrado, Mata Atlântica: cada um com seu jeito.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['ciclos-da-natureza'],
  conexoes: ['efeito-estufa', 'impactos-ambientais', 'cadeias-alimentares'],
  videoUrl: null,
  fontes: [
    { titulo: 'Manguezal, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Manguezal' },
    { titulo: 'Biomas, IBGE Educa', url: 'https://educa.ibge.gov.br/jovens/conheca-o-brasil/territorio/18307-biomas-brasileiros.html' },
    { titulo: 'Biome, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Biome' },
    { titulo: 'Amazon rainforest, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Amazon_rainforest' },
    { titulo: 'Cerrado, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cerrado' },
    { titulo: 'Atlantic Forest, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Atlantic_Forest' },
    { titulo: 'Caatinga, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Caatinga' },
    { titulo: 'Pampas, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pampas' },
    { titulo: 'Pantanal, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pantanal' },
    { titulo: 'Chico Mendes, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chico_Mendes' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
