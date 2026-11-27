import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'respiracao',
  titulo: 'Respiração e pulmões',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Por que o ar entra e sai sem você pensar?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['circulacao', 'respiracao-celular'],
  conexoes: ['gases', 'circulacao', 'respiracao-celular'],
  videoUrl: null,
  fontes: [
    { titulo: 'Respiratory system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Respiratory_system' },
    { titulo: 'Breathing, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Breathing' },
    { titulo: 'Pulmonary alveolus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pulmonary_alveolus' },
    { titulo: 'Lung, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lung' },
    { titulo: 'Thoracic diaphragm, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Thoracic_diaphragm' },
    { titulo: 'Boyle\'s law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Boyle%27s_law' },
    { titulo: 'Hemoglobin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hemoglobin' },
    { titulo: 'Iron lung, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Iron_lung' },
    { titulo: 'Atmospheric pressure, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Atmospheric_pressure' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
