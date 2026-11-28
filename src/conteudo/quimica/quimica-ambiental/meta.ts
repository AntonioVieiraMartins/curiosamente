import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'quimica-ambiental',
  titulo: 'Química e meio ambiente',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Chuva ácida, camada de ozônio e o que fazer.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['ph', 'combustiveis'],
  conexoes: ['efeito-estufa', 'impactos-ambientais', 'cadeias-alimentares'],
  videoUrl: null,
  fontes: [
    { titulo: 'Acid rain, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Acid_rain' },
    { titulo: 'Robert Angus Smith, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Robert_Angus_Smith' },
    { titulo: 'Ozone depletion, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ozone_depletion' },
    { titulo: 'Chlorofluorocarbon, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chlorofluorocarbon' },
    { titulo: 'Montreal Protocol, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Montreal_Protocol' },
    { titulo: 'Mario Molina, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Mario_Molina' },
    { titulo: 'Joseph Farman, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Joseph_Farman' },
    { titulo: 'Minamata disease, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Minamata_disease' },
    { titulo: 'Cubatão, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cubat%C3%A3o' },
    { titulo: 'Eutrophication, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Eutrophication' },
    { titulo: 'Green chemistry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Green_chemistry' },
    { titulo: 'Stockholm Convention on Persistent Organic Pollutants, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Stockholm_Convention_on_Persistent_Organic_Pollutants' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
