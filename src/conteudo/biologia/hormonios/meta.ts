import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'hormonios',
  titulo: 'Hormônios',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Mensageiros químicos que mandam no corpo.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['sistema-nervoso', 'circulacao'],
  conexoes: ['quimica-da-vida', 'sistema-nervoso', 'reproducao-e-puberdade'],
  videoUrl: null,
  fontes: [
    { titulo: 'Hormone, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hormone' },
    { titulo: 'Endocrine system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Endocrine_system' },
    { titulo: 'Secretin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Secretin' },
    { titulo: 'Ernest Starling, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ernest_Starling' },
    { titulo: 'Insulin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Insulin' },
    { titulo: 'Frederick Banting, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Frederick_Banting' },
    { titulo: 'Pituitary gland, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pituitary_gland' },
    { titulo: 'Iodine deficiency, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Iodine_deficiency' },
    { titulo: 'Adrenaline, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Adrenaline' },
    { titulo: 'Melatonin, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Melatonin' },
    { titulo: 'Diabetes, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Diabetes' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
