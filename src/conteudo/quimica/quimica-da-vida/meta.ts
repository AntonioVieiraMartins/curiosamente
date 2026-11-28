import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'quimica-da-vida',
  titulo: 'Química da vida',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Proteínas, açúcares e gorduras: de que somos feitos.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['quimica-do-carbono', 'polimeros'],
  conexoes: ['celula', 'dna-e-genes', 'digestao'],
  videoUrl: null,
  fontes: [
    { titulo: 'Biomolecule, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Biomolecule' },
    { titulo: 'Composition of the human body, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Composition_of_the_human_body' },
    { titulo: 'Carbohydrate, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Carbohydrate' },
    { titulo: 'Lipid, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lipid' },
    { titulo: 'Trans fat, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Trans_fat' },
    { titulo: 'Protein, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Protein' },
    { titulo: 'Denaturation (biochemistry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Denaturation_(biochemistry)' },
    { titulo: 'Vitamin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vitamin' },
    { titulo: 'James Lind, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/James_Lind' },
    { titulo: 'Casimir Funk, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Casimir_Funk' },
    { titulo: 'Friedrich Miescher, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Friedrich_Miescher' },
    { titulo: 'Lactose intolerance, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lactose_intolerance' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
