import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Cadeias e teias alimentares
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma cadeia alimentar?', verso: 'Sequência de seres em que um serve de alimento para o seguinte. A seta mostra o caminho da energia: de quem é comido para quem come.' },
  { tipo: 'definição', frente: 'O que é uma teia alimentar?', verso: 'Várias cadeias ligadas entre si. É mais parecida com a natureza, onde quase todo ser come e é comido por mais de um.' },
  { tipo: 'definição', frente: 'O que são produtores?', verso: 'Seres que fazem o próprio alimento, em geral pela fotossíntese (plantas, algas). Estão na base da cadeia.' },
  { tipo: 'definição', frente: 'O que são consumidores primários, secundários e terciários?', verso: 'Primários comem produtores (herbívoros). Secundários comem herbívoros. Terciários comem outros carnívoros.' },
  { tipo: 'definição', frente: 'O que fazem os decompositores?', verso: 'Fungos e bactérias que decompõem restos de seres mortos e devolvem os nutrientes ao solo e à água.' },
  { tipo: 'regra', frente: 'Para onde vai a seta numa cadeia alimentar?', verso: 'Da presa para o predador. A seta mostra o caminho da energia, e não "quem ataca quem".' },
  { tipo: 'regra', frente: 'Qual é a regra dos 10%?', verso: 'Em média, só cerca de 10% da energia de um nível passa para o seguinte. O resto vira calor, fezes e partes não aproveitadas.' },
  { tipo: 'por quê', frente: 'Por que as cadeias têm poucos níveis?', verso: 'Porque a energia diminui muito a cada passo. Depois de 4 ou 5 níveis, sobra pouco para sustentar outro.' },
  { tipo: 'por quê', frente: 'Por que a energia não circula, mas a matéria sim?', verso: 'A energia se perde como calor e precisa vir sempre do Sol. Os átomos (carbono, nitrogênio...) são reaproveitados pelos decompositores.' },
  { tipo: 'conta', frente: 'Se os produtores têm 10.000 unidades de energia e passa 10%, quanto chega aos consumidores secundários?', verso: '10.000 · 0,1 = 1.000 (primários), e 1.000 · 0,1 = 100 nos secundários.' },
  { tipo: 'regra', frente: 'O que é uma cascata trófica?', verso: 'Efeito em cadeia: mudar um ser de cima (por exemplo, tirar ou devolver um predador) muda os de baixo.' },
  { tipo: 'história', frente: 'O que aconteceu com a volta dos lobos a Yellowstone?', verso: 'Em 1995 e 1996 os lobos foram reintroduzidos. Os alces diminuíram e passaram a se movimentar mais, e a vegetação do rio se recuperou em vários trechos.' },
  { tipo: 'regra', frente: 'O que é bioacumulação?', verso: 'Substâncias que o corpo não elimina (mercúrio, DDT) se concentram a cada nível da cadeia, e o topo recebe a maior dose.' },
  { tipo: 'história', frente: 'O que denunciou Rachel Carson em 1962?', verso: 'Em Primavera Silenciosa, mostrou que inseticidas como o DDT passavam pela cadeia alimentar e prejudicavam aves.' },
  { tipo: 'pegadinha', frente: 'Se o predador de topo some, os de baixo ficam melhor?', verso: 'Nem sempre. As presas podem se multiplicar demais, esgotar a comida e desequilibrar toda a teia.' },
]

export default cartoes
