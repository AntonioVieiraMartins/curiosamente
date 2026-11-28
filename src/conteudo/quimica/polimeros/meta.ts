import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'polimeros',
  titulo: 'Plásticos e polímeros',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Moléculas que formam correntes gigantes.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['quimica-do-carbono'],
  conexoes: ['quimica-da-vida', 'impactos-ambientais', 'combustiveis'],
  videoUrl: null,
  fontes: [
    { titulo: 'Polymer, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Polymer' },
    { titulo: 'Hermann Staudinger, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hermann_Staudinger' },
    { titulo: 'Vulcanization, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vulcanization' },
    { titulo: 'Charles Goodyear, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Charles_Goodyear' },
    { titulo: 'Bakelite, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Bakelite' },
    { titulo: 'Polyethylene, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Polyethylene' },
    { titulo: 'Nylon, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Nylon' },
    { titulo: 'Polytetrafluoroethylene, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Polytetrafluoroethylene' },
    { titulo: 'Kevlar, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Kevlar' },
    { titulo: 'Resin identification code, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Resin_identification_code' },
    { titulo: 'Microplastics, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Microplastics' },
    { titulo: 'Plastic recycling, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Plastic_recycling' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
