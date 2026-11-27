import type { MetaCapsula } from '../../../tipos'

const meta: MetaCapsula = {
  id: 'contagem',
  titulo: 'Contagem',
  area: 'matematica',
  trilha: 'fundamental',
  serie: '8º ano',
  resumo: '3 camisas e 2 calças: quantas roupas diferentes?',
  duracaoMin: 50,
  xp: 100,
  prerequisitos: ['probabilidade-simples'],
  conexoes: ['combinatoria', 'probabilidade-simples', 'numeros-primos'],
  videoUrl: null,
  fontes: [
    { titulo: 'Rule of product, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rule_of_product' },
    { titulo: 'Combinatorics, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Combinatorics' },
    { titulo: 'Factorial, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Factorial' },
    { titulo: 'Pingala, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Pingala' },
    { titulo: 'Dissertatio de arte combinatoria, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Dissertatio_de_Arte_Combinatoria' },
    { titulo: 'Vehicle registration plates of Brazil, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Brazil' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Matemática, 8º ano', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/matematica' },
  ],
}

export default meta
