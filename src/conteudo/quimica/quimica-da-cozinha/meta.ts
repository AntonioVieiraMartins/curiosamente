import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'quimica-da-cozinha',
  titulo: 'Química da cozinha',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Por que o bolo cresce e a maçã escurece?',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['reacoes-quimicas', 'quimica-da-vida'],
  conexoes: ['velocidade-das-reacoes', 'membrana-e-osmose', 'funcoes-inorganicas'],
  videoUrl: null,
  fontes: [
    { titulo: 'Maillard reaction, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Maillard_reaction' },
    { titulo: 'Caramelization, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Caramelization' },
    { titulo: 'Baking powder, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Baking_powder' },
    { titulo: 'Yeast in baking, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Baker%27s_yeast' },
    { titulo: 'Enzymatic browning, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Enzymatic_browning' },
    { titulo: 'Mayonnaise, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Mayonnaise' },
    { titulo: 'Starch gelatinization, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Starch_gelatinization' },
    { titulo: 'Nicolas Appert, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Nicolas_Appert' },
    { titulo: 'Food preservation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Food_preservation' },
    { titulo: 'Popcorn, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Popcorn' },
    { titulo: 'Molecular gastronomy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Molecular_gastronomy' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
