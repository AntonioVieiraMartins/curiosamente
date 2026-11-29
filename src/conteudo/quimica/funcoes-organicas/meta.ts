import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'funcoes-organicas',
  titulo: 'Funções orgânicas',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Álcool, vinagre e cheiro de banana: o que muda na molécula?',
  duracaoMin: 65,
  xp: 100,
  prerequisitos: ['quimica-do-carbono', 'ligacoes-quimicas'],
  conexoes: ['quimica-do-carbono', 'isomeria', 'reacoes-organicas', 'quimica-da-vida', 'moleculas-e-polaridade'],
  videoUrl: null,
  fontes: [
    { titulo: 'Functional group, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Functional_group' },
    { titulo: 'IUPAC nomenclature of organic chemistry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/IUPAC_nomenclature_of_organic_chemistry' },
    { titulo: 'History of aspirin (salgueiro, Gerhardt, Hoffmann e Bayer), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/History_of_aspirin' },
    { titulo: 'Joseph Lister (fenol na cirurgia), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Joseph_Lister' },
    { titulo: 'Ester (aromas de frutas), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ester' },
    { titulo: 'Isoamyl acetate (cheiro de banana), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Isoamyl_acetate' },
    { titulo: 'Trimethylamine (cheiro de peixe), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Trimethylamine' },
    { titulo: 'Amine, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Amine' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
