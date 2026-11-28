import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'imunidade-e-vacinas',
  titulo: 'Imunidade e vacinas',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Como o corpo aprende a lutar sem ficar doente.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['virus-e-bacterias', 'celula'],
  conexoes: ['virus-e-bacterias', 'circulacao', 'exponencial'],
  videoUrl: null,
  fontes: [
    { titulo: 'Immune system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Immune_system' },
    { titulo: 'Antibody, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Antibody' },
    { titulo: 'Vaccine, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vaccine' },
    { titulo: 'Edward Jenner, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Edward_Jenner' },
    { titulo: 'Variolation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Variolation' },
    { titulo: 'Élie Metchnikoff, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/%C3%89lie_Metchnikoff' },
    { titulo: 'Emil von Behring, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Emil_von_Behring' },
    { titulo: 'Vaccine Revolt, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vaccine_Revolt' },
    { titulo: 'MMR vaccine and autism, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/MMR_vaccine_and_autism' },
    { titulo: 'Programa Nacional de Imunizações, Ministério da Saúde', url: 'https://www.gov.br/saude/pt-br/composicao/svsa/vacinacao-imunizacao-pni' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
