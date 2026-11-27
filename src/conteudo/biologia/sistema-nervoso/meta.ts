import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'sistema-nervoso',
  titulo: 'Sistema nervoso',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Como um toque vira um pensamento em frações de segundo.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['celula', 'circulacao'],
  conexoes: ['respiracao', 'celula', 'dna-e-genes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Nervous system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Nervous_system' },
    { titulo: 'Neuron, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Neuron' },
    { titulo: 'Action potential, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Action_potential' },
    { titulo: 'Myelin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Myelin' },
    { titulo: 'Synapse, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Synapse' },
    { titulo: 'Reflex arc, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Reflex_arc' },
    { titulo: 'Phineas Gage, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Phineas_Gage' },
    { titulo: 'Santiago Ramón y Cajal, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Santiago_Ram%C3%B3n_y_Cajal' },
    { titulo: 'Suzana Herculano-Houzel, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Suzana_Herculano-Houzel' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
