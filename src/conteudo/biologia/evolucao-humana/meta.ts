import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'evolucao-humana',
  titulo: 'Evolução humana',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Viemos do macaco? Não exatamente.',
  duracaoMin: 60,
  xp: 100,
  prerequisitos: ['selecao-natural', 'fosseis-e-tempo'],
  conexoes: ['selecao-natural', 'fosseis-e-tempo', 'genetica-de-populacoes', 'classificacao', 'dna-e-genes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Human evolution, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Human_evolution' },
    { titulo: 'Lucy (Australopithecus), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lucy_(Australopithecus)' },
    { titulo: 'Laetoli (pegadas de 3,66 milhões de anos), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Laetoli' },
    { titulo: 'Taung Child (Raymond Dart), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Taung_Child' },
    { titulo: 'Turkana Boy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Turkana_Boy' },
    { titulo: 'Sahelanthropus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sahelanthropus' },
    { titulo: 'Homo erectus, Homo floresiensis e Homo naledi, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Homo_erectus' },
    { titulo: 'Neanderthal e Denisovan, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Neanderthal' },
    { titulo: 'Svante Pääbo (Nobel de 2022), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Svante_P%C3%A4%C3%A4bo' },
    { titulo: 'Jebel Irhoud (Homo sapiens de cerca de 300 mil anos), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Jebel_Irhoud' },
    { titulo: 'Mitochondrial Eve, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Mitochondrial_Eve' },
    { titulo: 'Recent African origin of modern humans, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Recent_African_origin_of_modern_humans' },
    { titulo: 'Oldowan, Acheulean e Lomekwi, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Oldowan' },
    { titulo: 'Luzia Woman, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Luzia_Woman' },
    { titulo: 'Settlement of the Americas, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Settlement_of_the_Americas' },
    { titulo: 'Lactase persistence e EPAS1 (adaptação à altitude), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lactase_persistence' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
