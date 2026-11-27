import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'digestao',
  titulo: 'Digestão',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'A viagem de um pão pelo seu corpo.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['celula'],
  conexoes: ['funcoes-inorganicas', 'circulacao', 'respiracao-celular'],
  videoUrl: null,
  fontes: [
    { titulo: 'Human digestive system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Human_digestive_system' },
    { titulo: 'William Beaumont, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/William_Beaumont' },
    { titulo: 'Gastric acid, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Gastric_acid' },
    { titulo: 'Pepsin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pepsin' },
    { titulo: 'Small intestine, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Small_intestine' },
    { titulo: 'Helicobacter pylori, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Helicobacter_pylori' },
    { titulo: 'Ivan Pavlov, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ivan_Pavlov' },
    { titulo: 'Peristalsis, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Peristalsis' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
