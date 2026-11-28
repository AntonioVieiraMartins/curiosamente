import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Rins e excreção
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Excreção x egestão?', verso: 'Excreção: eliminar resíduos das células (CO₂, ureia). Egestão: eliminar restos de comida não absorvidos (fezes).' },
  { tipo: 'regra', frente: 'Quais órgãos fazem excreção?', verso: 'Pulmões (CO₂), pele (suor), fígado (faz a ureia) e rins (os principais).' },
  { tipo: 'regra', frente: 'Por que o fígado faz ureia?', verso: 'A amônia que sobra das proteínas é muito tóxica; a ureia é bem menos e pode viajar pelo sangue.' },
  { tipo: 'regra', frente: 'Qual o caminho da urina?', verso: 'Rim, ureter, bexiga e uretra.' },
  { tipo: 'definição', frente: 'O que é o néfron?', verso: 'A unidade de filtragem do rim: glomérulo, cápsula de Bowman, túbulo e ducto coletor. Cerca de 1 milhão por rim.' },
  { tipo: 'regra', frente: 'Quais as três etapas do néfron?', verso: 'Filtração (no glomérulo), reabsorção (o útil volta ao sangue) e secreção (o túbulo tira mais coisas do sangue).' },
  { tipo: 'conta', frente: 'Quanto os rins filtram e quanto vira urina?', verso: 'Cerca de 180 litros por dia são filtrados; só cerca de 1,5 litro vira urina.' },
  { tipo: 'regra', frente: 'O que não passa no filtro do glomérulo?', verso: 'Células do sangue e proteínas grandes. Se aparecem na urina, há problema.' },
  { tipo: 'regra', frente: 'O que o ADH faz?', verso: 'Faz o rim devolver mais água ao sangue. Com sede, ADH alto e urina escura. O álcool inibe o ADH.' },
  { tipo: 'regra', frente: 'O que a aldosterona faz?', verso: 'Faz o rim guardar sódio (e água junto) e ajuda a controlar a pressão.' },
  { tipo: 'pegadinha', frente: 'Glicose na urina é normal?', verso: 'Não. Indica glicose alta no sangue, como no diabetes: o túbulo não consegue reabsorver tudo.' },
  { tipo: 'regra', frente: 'Como funciona a hemodiálise?', verso: 'O sangue passa por uma membrana ao lado de um líquido limpo, e a ureia sai por difusão.' },
  { tipo: 'definição', frente: 'Amônia, ureia e ácido úrico: quem usa?', verso: 'Amônia: peixes de água doce. Ureia: mamíferos. Ácido úrico: aves, répteis e insetos (economiza água).' },
  { tipo: 'história', frente: 'O que Wöhler fez em 1828?', verso: 'Fabricou ureia em laboratório, a partir de uma substância mineral, ajudando a derrubar a ideia de força vital.' },
  { tipo: 'história', frente: 'Quem criou a hemodiálise?', verso: 'Willem Kolff, na Holanda, durante a Segunda Guerra, com tubos de tripa de salsicha.' },
]

export default cartoes
