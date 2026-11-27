import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Funções modulares
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é o módulo (valor absoluto) de um número?', verso: 'A distância dele até o zero na reta numérica. Por isso nunca é negativo.' },
  { tipo: 'regra', frente: 'Como se define |x| por casos?', verso: '|x| = x se x ≥ 0, e |x| = −x se x < 0 (o "−x" de um negativo é positivo).' },
  { tipo: 'conta', frente: 'Quanto vale |−9| + |4|?', verso: '9 + 4 = 13.' },
  { tipo: 'regra', frente: 'O que mede |x − a|?', verso: 'A distância entre x e a na reta numérica.' },
  { tipo: 'regra', frente: 'Como resolver |A| = b, com b positivo?', verso: 'A = b ou A = −b: duas soluções, uma de cada lado.' },
  { tipo: 'pegadinha', frente: 'Quantas soluções tem |x| = −3?', verso: 'Nenhuma: o módulo nunca é negativo.' },
  { tipo: 'regra', frente: 'Como resolver |x − a| < b?', verso: 'Fica entre os dois extremos: a − b < x < a + b (perto de a).' },
  { tipo: 'regra', frente: 'Como resolver |x − a| > b?', verso: 'Longe de a: x < a − b ou x > a + b (duas pontas).' },
  { tipo: 'pegadinha', frente: '|a + b| é sempre igual a |a| + |b|?', verso: 'Não. Só vale ≤ (desigualdade triangular). Ex.: |3 + (−3)| = 0, mas |3| + |−3| = 6.' },
  { tipo: 'regra', frente: 'Quanto vale √(x²)?', verso: '|x|, e não x. Ex.: √((−5)²) = 5.' },
  { tipo: 'regra', frente: 'Qual a forma do gráfico de y = |x|?', verso: 'Um V com a ponta na origem (0, 0).' },
  { tipo: 'regra', frente: 'Onde fica a ponta do V de y = k·|x − a| + c?', verso: 'No ponto (a; c).' },
  { tipo: 'regra', frente: 'O que o módulo faz com o gráfico de f(x)?', verso: 'Rebate para cima a parte que está abaixo do eixo x. O resto fica igual.' },
  { tipo: 'conta', frente: 'Resolva |2x − 5| = 7.', verso: '2x − 5 = 7 dá x = 6; 2x − 5 = −7 dá x = −1.' },
  { tipo: 'problema', frente: 'Peça de 50 mm com tolerância de 0,5 mm: qual desigualdade a aprova?', verso: '|medida − 50| ≤ 0,5, ou seja, entre 49,5 e 50,5 mm.' },
  { tipo: 'história', frente: 'Quem criou as barras verticais |x| do módulo?', verso: 'Karl Weierstrass, em 1841.' },
]

export default cartoes
