import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'rins-e-excrecao',
  titulo: 'Rins e excreção',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Seus rins filtram todo o sangue dezenas de vezes por dia.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['circulacao', 'membrana-e-osmose'],
  conexoes: ['circulacao', 'hormonios', 'membrana-e-osmose'],
  videoUrl: null,
  fontes: [
    { titulo: 'Kidney, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Kidney' },
    { titulo: 'Nephron, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Nephron' },
    { titulo: 'Urinary system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Urinary_system' },
    { titulo: 'Excretion, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Excretion' },
    { titulo: 'Wöhler synthesis, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/W%C3%B6hler_synthesis' },
    { titulo: 'William Bowman, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sir_William_Bowman,_1st_Baronet' },
    { titulo: 'Willem Johan Kolff, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Willem_Johan_Kolff' },
    { titulo: 'Hemodialysis, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hemodialysis' },
    { titulo: 'Kidney transplantation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Kidney_transplantation' },
    { titulo: 'Kidney stone disease, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Kidney_stone_disease' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
