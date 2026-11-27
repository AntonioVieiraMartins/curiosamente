import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Sistemas lineares
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma equação linear?', verso: 'Uma equação em que cada incógnita aparece só com expoente 1, sem multiplicar uma pela outra. Ex.: 2x + 3y − z = 7.' },
  { tipo: 'definição', frente: 'O que é um sistema linear?', verso: 'Um conjunto de equações lineares com as mesmas incógnitas, que devem valer ao mesmo tempo.' },
  { tipo: 'definição', frente: 'O que é a solução de um sistema?', verso: 'Um conjunto de valores das incógnitas que satisfaz todas as equações ao mesmo tempo.' },
  { tipo: 'regra', frente: 'Como classificar um sistema pelo número de soluções?', verso: 'SPD: uma solução. SPI: infinitas. SI: nenhuma.' },
  { tipo: 'regra', frente: 'Como se vê um sistema 2×2 no plano?', verso: 'Cada equação é uma reta. Cruzam-se (SPD), coincidem (SPI) ou são paralelas (SI).' },
  { tipo: 'regra', frente: 'Método da substituição?', verso: 'Isola uma incógnita numa equação e a substitui nas outras.' },
  { tipo: 'regra', frente: 'Método da adição?', verso: 'Multiplica as equações para que uma incógnita tenha coeficientes opostos; somando, ela some.' },
  { tipo: 'regra', frente: 'O que é a matriz ampliada?', verso: 'A matriz com os coeficientes e uma última coluna com os termos independentes.' },
  { tipo: 'regra', frente: 'Quais as operações permitidas no escalonamento?', verso: 'Trocar duas linhas, multiplicar uma linha por número não nulo e somar a uma linha um múltiplo de outra.' },
  { tipo: 'regra', frente: 'Como é um sistema "em escada"?', verso: 'Cada linha começa com mais zeros do que a anterior. Resolve-se de baixo para cima.' },
  { tipo: 'pegadinha', frente: 'Que linha revela um sistema impossível?', verso: 'Uma linha 0x + 0y + 0z = c com c diferente de 0.' },
  { tipo: 'pegadinha', frente: 'Que linha revela infinitas soluções?', verso: 'Linhas inteiras de zeros (0 = 0) sobram, deixando menos equações úteis que incógnitas.' },
  { tipo: 'regra', frente: 'Regra de Cramer para 2×2?', verso: 'x = Dx ÷ D e y = Dy ÷ D, em que D é o determinante dos coeficientes e Dx, Dy trocam uma coluna pelos termos independentes.' },
  { tipo: 'pegadinha', frente: 'Quando a regra de Cramer não funciona?', verso: 'Quando D = 0: o sistema é SPI ou SI.' },
  { tipo: 'regra', frente: 'O que o sistema homogêneo sempre tem?', verso: 'A solução trivial (todas as incógnitas iguais a 0). Pode ter outras se D = 0.' },
  { tipo: 'história', frente: 'Quem resolveu sistemas primeiro?', verso: 'Os chineses dos "Nove capítulos" (antes de Cristo), com um método parecido com o escalonamento. Gauss o popularizou no séc. 19.' },
]

export default cartoes
