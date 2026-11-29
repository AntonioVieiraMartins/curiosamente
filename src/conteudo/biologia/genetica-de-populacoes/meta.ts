import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'genetica-de-populacoes',
  titulo: 'Genética de populações',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Dá para calcular quantas pessoas carregam um gene escondido?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['mendel', 'selecao-natural'],
  conexoes: ['selecao-natural', 'mendel', 'heredogramas', 'evolucao-humana', 'probabilidade'],
  videoUrl: null,
  fontes: [
    { titulo: 'Hardy–Weinberg principle (Hardy e Weinberg, 1908; Yule; Punnett), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle' },
    { titulo: 'G. H. Hardy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/G._H._Hardy' },
    { titulo: 'Wilhelm Weinberg, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Wilhelm_Weinberg' },
    { titulo: 'Population genetics (Fisher, Haldane e Wright), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Population_genetics' },
    { titulo: 'Genetic drift, Population bottleneck e Founder effect, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Founder_effect' },
    { titulo: 'Cheetah (baixa diversidade genética), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cheetah' },
    { titulo: 'Northern elephant seal (caça no século 19), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Northern_elephant_seal' },
    { titulo: 'Ellis–van Creveld syndrome (Amish de Lancaster), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ellis%E2%80%93van_Creveld_syndrome' },
    { titulo: 'Sickle cell disease e malária (vantagem do heterozigoto), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sickle_cell_trait' },
    { titulo: 'Cystic fibrosis (frequência em europeus), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cystic_fibrosis' },
    { titulo: 'Síndrome SPOAN (Serrinha dos Pintos, RN), Wikipedia em português', url: 'https://pt.wikipedia.org/wiki/S%C3%ADndrome_de_Spoan' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
