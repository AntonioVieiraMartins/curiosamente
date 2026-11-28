import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'quimica-do-carbono',
  titulo: 'Química do carbono',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Por que a vida é feita de carbono?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['ligacoes-quimicas', 'moleculas-e-polaridade'],
  conexoes: ['quimica-da-vida', 'polimeros', 'combustiveis'],
  videoUrl: null,
  fontes: [
    { titulo: 'Organic chemistry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Organic_chemistry' },
    { titulo: 'Carbon, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Carbon' },
    { titulo: 'Catenation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Catenation' },
    { titulo: 'Wöhler synthesis, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/W%C3%B6hler_synthesis' },
    { titulo: 'Vitalism, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vitalism' },
    { titulo: 'August Kekulé, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/August_Kekul%C3%A9' },
    { titulo: 'Alkane, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Alkane' },
    { titulo: 'Functional group, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Functional_group' },
    { titulo: 'Isomer, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Isomer' },
    { titulo: 'IUPAC nomenclature of organic chemistry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/IUPAC_nomenclature_of_organic_chemistry' },
    { titulo: 'Thalidomide, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Thalidomide' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
