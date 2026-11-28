import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'combustiveis',
  titulo: 'Combustíveis e energia',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'De onde vem a energia do carro e do fogão?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['energia-nas-reacoes', 'quimica-do-carbono'],
  conexoes: ['efeito-estufa', 'fotossintese', 'quimica-ambiental'],
  videoUrl: null,
  fontes: [
    { titulo: 'Fuel, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fuel' },
    { titulo: 'Heat of combustion, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Heat_of_combustion' },
    { titulo: 'Petroleum, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Petroleum' },
    { titulo: 'Fractional distillation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Fractional_distillation' },
    { titulo: 'Octane rating, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Octane_rating' },
    { titulo: 'Ethanol fuel in Brazil, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ethanol_fuel_in_Brazil' },
    { titulo: 'Flexible-fuel vehicle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Flexible-fuel_vehicle' },
    { titulo: 'Biodiesel, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Biodiesel' },
    { titulo: 'Biogas, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Biogas' },
    { titulo: 'Green hydrogen, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Green_hydrogen' },
    { titulo: 'Rudolf Diesel, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rudolf_Diesel' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
