import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'populacoes',
  titulo: 'Populações e crescimento',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Coelhos e raposas: por que a conta não cresce para sempre?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['cadeias-alimentares'],
  conexoes: ['exponencial', 'ciclos-da-natureza', 'selecao-natural'],
  videoUrl: null,
  fontes: [
    { titulo: 'Relações ecológicas, Wikipédia em português', url: 'https://pt.wikipedia.org/wiki/Rela%C3%A7%C3%B5es_ecol%C3%B3gicas' },
    { titulo: 'Population ecology, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Population_ecology' },
    { titulo: 'Exponential growth, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Exponential_growth' },
    { titulo: 'Logistic function, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Logistic_function' },
    { titulo: 'Carrying capacity, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Carrying_capacity' },
    { titulo: 'Lotka-Volterra equations, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations' },
    { titulo: 'Thomas Robert Malthus, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Thomas_Robert_Malthus' },
    { titulo: 'Mark and recapture, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Mark_and_recapture' },
    { titulo: 'Rabbits in Australia, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Rabbits_in_Australia' },
    { titulo: 'World population, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/World_population' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
