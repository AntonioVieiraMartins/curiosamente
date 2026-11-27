import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Congruência de triângulos
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que são triângulos congruentes?', verso: 'Triângulos com mesma forma e mesmo tamanho: um encaixa no outro, depois de girar, deslizar ou espelhar.' },
  { tipo: 'definição', frente: 'O que são elementos correspondentes?', verso: 'Lados e ângulos que ocupam o mesmo lugar nos dois triângulos congruentes. Eles são iguais.' },
  { tipo: 'regra', frente: 'Qual é o caso LLL?', verso: 'Se os três lados de um triângulo são iguais aos três lados do outro, eles são congruentes.' },
  { tipo: 'regra', frente: 'Qual é o caso LAL?', verso: 'Dois lados e o ângulo entre eles iguais. O ângulo precisa estar entre os dois lados.' },
  { tipo: 'regra', frente: 'Qual é o caso ALA?', verso: 'Dois ângulos e o lado entre eles iguais.' },
  { tipo: 'regra', frente: 'Qual é o caso LAAo?', verso: 'Um lado, um ângulo adjacente a ele e o ângulo oposto a ele iguais. Como a soma é 180°, cai no ALA.' },
  { tipo: 'regra', frente: 'Qual é o caso especial dos triângulos retângulos?', verso: 'Hipotenusa e um cateto iguais (caso cateto-hipotenusa). O outro cateto sai por Pitágoras.' },
  { tipo: 'pegadinha', frente: 'Três ângulos iguais (AAA) garantem congruência?', verso: 'Não. Garantem apenas semelhança: mesma forma, mas tamanhos podem ser diferentes.' },
  { tipo: 'pegadinha', frente: 'Dois lados e um ângulo que não está entre eles (LLA) bastam?', verso: 'Não. Pode haver dois triângulos diferentes com os mesmos dados.' },
  { tipo: 'regra', frente: 'Quando três segmentos formam um triângulo?', verso: 'Quando o maior é menor que a soma dos outros dois. Com 3, 4 e 8 não fecha.' },
  { tipo: 'regra', frente: 'O que se sabe sobre os ângulos da base de um triângulo isósceles?', verso: 'São iguais. A prova divide o triângulo em dois triângulos congruentes.' },
  { tipo: 'regra', frente: 'Qual propriedade têm os pontos da mediatriz de um segmento?', verso: 'Ficam à mesma distância das duas extremidades do segmento.' },
  { tipo: 'conta', frente: 'Por que os lados opostos de um paralelogramo são iguais?', verso: 'A diagonal o divide em dois triângulos congruentes, e os lados opostos são lados correspondentes.' },
  { tipo: 'história', frente: 'Quem organizou os casos de congruência há mais de 2.000 anos?', verso: 'Euclides, nos Elementos (Livro I): os casos LAL, LLL e ALA aparecem como proposições 4, 8 e 26.' },
  { tipo: 'história', frente: 'Como Tales teria medido a distância de um navio?', verso: 'Segundo relatos antigos, usando triângulos de mesma forma. A ideia de triângulos congruentes ou semelhantes é a base.' },
]

export default cartoes
