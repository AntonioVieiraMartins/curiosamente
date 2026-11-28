import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'oxirreducao-e-pilhas',
  titulo: 'Oxirredução, pilhas e baterias',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Como uma pilha transforma química em eletricidade?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['reacoes-quimicas', 'tabela-periodica'],
  conexoes: ['respiracao-celular', 'reacoes-quimicas', 'balanceamento'],
  videoUrl: null,
  fontes: [
    { titulo: 'Redox, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Redox' },
    { titulo: 'Oxidation state, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Oxidation_state' },
    { titulo: 'Galvanic cell, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Galvanic_cell' },
    { titulo: 'Daniell cell, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Daniell_cell' },
    { titulo: 'Voltaic pile, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Voltaic_pile' },
    { titulo: 'Luigi Galvani, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Luigi_Galvani' },
    { titulo: 'Standard electrode potential (data page), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page)' },
    { titulo: 'Lead–acid battery, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lead%E2%80%93acid_battery' },
    { titulo: 'Lithium-ion battery, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lithium-ion_battery' },
    { titulo: 'Hall–Héroult process, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hall%E2%80%93H%C3%A9roult_process' },
    { titulo: 'Cathodic protection, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cathodic_protection' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
