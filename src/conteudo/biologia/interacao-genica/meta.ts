import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'interacao-genica',
  titulo: 'Interação gênica e herança quantitativa',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Por que a cor da pele tem tantos tons, e não só dois?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['mendel', 'heredogramas'],
  conexoes: ['mendel', 'heredogramas', 'genes-ligados', 'selecao-natural', 'probabilidade'],
  videoUrl: null,
  fontes: [
    { titulo: 'Epistasis (Bateson, 1907; proporções 9:3:4, 12:3:1, 9:7, 13:3, 15:1), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Epistasis' },
    { titulo: 'William Bateson, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/William_Bateson' },
    { titulo: 'Reginald Punnett, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Reginald_Punnett' },
    { titulo: 'Comb (anatomy): cristas rosa, ervilha, noz e simples, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Comb_(anatomy)' },
    { titulo: 'Labrador Retriever coat colour genetics, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Labrador_Retriever_coat_colour_genetics' },
    { titulo: 'Herman Nilsson-Ehle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Herman_Nilsson-Ehle' },
    { titulo: 'Quantitative trait locus e Polygene, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Polygene' },
    { titulo: 'The Correlation between Relatives on the Supposition of Mendelian Inheritance (Fisher, 1918), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/The_Correlation_between_Relatives_on_the_Supposition_of_Mendelian_Inheritance' },
    { titulo: 'Pleiotropy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pleiotropy' },
    { titulo: 'Lethal allele (Lucien Cuénot e o camundongo amarelo), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lethal_allele' },
    { titulo: 'hh blood group (fenótipo Bombaim), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hh_blood_group' },
    { titulo: 'Himalayan rabbit e alelos do gene C, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Himalayan_rabbit' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
