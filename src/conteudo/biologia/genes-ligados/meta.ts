import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'genes-ligados',
  titulo: 'Genes ligados e mapas genéticos',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Por que alguns genes viajam juntos de geração em geração?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['mendel', 'divisao-celular'],
  conexoes: ['mendel', 'divisao-celular', 'interacao-genica', 'heredogramas', 'biotecnologia'],
  videoUrl: null,
  fontes: [
    { titulo: 'Genetic linkage (Bateson, Saunders e Punnett; Morgan), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Genetic_linkage' },
    { titulo: 'Thomas Hunt Morgan (Nobel de 1933), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Thomas_Hunt_Morgan' },
    { titulo: 'Alfred Sturtevant (primeiro mapa genético, 1913), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Alfred_Sturtevant' },
    { titulo: 'Chromosomal crossover (Janssens; Creighton e McClintock, 1931), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chromosomal_crossover' },
    { titulo: 'Centimorgan, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Centimorgan' },
    { titulo: 'Genetic map e Gene mapping, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Gene_mapping' },
    { titulo: 'Barbara McClintock, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Barbara_McClintock' },
    { titulo: 'Huntingtin (gene localizado no cromossomo 4 em 1983), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Huntingtin' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
