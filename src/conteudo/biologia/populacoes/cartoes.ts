import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Populações e crescimento
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma população, em ecologia?', verso: 'Conjunto de indivíduos da mesma espécie que vivem num mesmo lugar e na mesma época.' },
  { tipo: 'definição', frente: 'O que é densidade populacional?', verso: 'Número de indivíduos por unidade de área (ou de volume). Exemplo: 300 animais em 150 km² dão 2 por km².' },
  { tipo: 'regra', frente: 'Quais quatro fatores mudam o tamanho de uma população?', verso: 'Natalidade e imigração fazem crescer. Mortalidade e emigração fazem diminuir.' },
  { tipo: 'conta', frente: 'Como se calcula o saldo de uma população por ano?', verso: 'Nascimentos − mortes + imigração − emigração.' },
  { tipo: 'regra', frente: 'Como é o crescimento exponencial?', verso: 'A população multiplica pelo mesmo fator a cada período. A curva sobe cada vez mais rápido, em forma de J.' },
  { tipo: 'regra', frente: 'Como é o crescimento logístico?', verso: 'Começa parecido com o exponencial, mas desacelera perto do limite do ambiente e forma uma curva em S.' },
  { tipo: 'definição', frente: 'O que é capacidade de suporte (K)?', verso: 'Número máximo de indivíduos que o ambiente sustenta por muito tempo, com a comida, a água e o espaço que tem.' },
  { tipo: 'conta', frente: 'Em que tamanho a população logística cresce mais rápido?', verso: 'Na metade da capacidade de suporte (K ÷ 2).' },
  { tipo: 'regra', frente: 'Quais são os fatores que limitam uma população?', verso: 'Falta de comida e espaço, doenças, predadores, competição e mudanças do clima.' },
  { tipo: 'regra', frente: 'O que mostra o modelo de predador e presa?', verso: 'As duas populações sobem e descem em ondas: as presas aumentam, depois os predadores, e as presas caem de novo.' },
  { tipo: 'conta', frente: 'Como funciona a marca e recaptura?', verso: 'Estimativa = marcados × capturados na 2ª vez ÷ marcados encontrados na 2ª vez.' },
  { tipo: 'história', frente: 'O que defendeu Malthus em 1798?', verso: 'Que a população cresce mais rápido que a produção de alimentos e, por isso, acaba limitada por fome e doenças.' },
  { tipo: 'história', frente: 'O que aconteceu com os coelhos na Austrália?', verso: 'Em 1859 foram soltos cerca de 24 coelhos, sem predadores. A população explodiu e virou praga.' },
  { tipo: 'pegadinha', frente: 'Crescer 10% ao ano é crescer 10 a mais por ano?', verso: 'Não. É 10% do total de cada ano, então o aumento fica cada vez maior (juros compostos).' },
  { tipo: 'definição', frente: 'Relações ecológicas: sinais de cada uma?', verso: 'Mutualismo e protocooperação (+ +), comensalismo e inquilinismo (+ 0), parasitismo e predação (+ −), competição (− −).' },
]

export default cartoes
