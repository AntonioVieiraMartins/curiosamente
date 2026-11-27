import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Números complexos
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é a unidade imaginária?', verso: 'i, definida por i² = −1. É o número cujo quadrado dá −1.' },
  { tipo: 'definição', frente: 'O que é um número complexo?', verso: 'z = a + bi, com a e b reais. a é a parte real e b é a parte imaginária.' },
  { tipo: 'regra', frente: 'Como se somam dois complexos?', verso: 'Soma-se a parte real com a real e a imaginária com a imaginária.' },
  { tipo: 'regra', frente: 'Como se multiplicam dois complexos?', verso: 'Distribui-se como em polinômios e troca-se i² por −1. (a + bi)(c + di) = (ac − bd) + (ad + bc)i.' },
  { tipo: 'regra', frente: 'Potências de i?', verso: 'Repetem de 4 em 4: i⁰ = 1, i¹ = i, i² = −1, i³ = −i, i⁴ = 1. Use o resto da divisão do expoente por 4.' },
  { tipo: 'definição', frente: 'O que é o conjugado de a + bi?', verso: 'a − bi: troca o sinal da parte imaginária. É o espelho no eixo real.' },
  { tipo: 'regra', frente: 'Para que serve o conjugado?', verso: 'z · conjugado de z = a² + b², um número real. Serve para dividir complexos.' },
  { tipo: 'regra', frente: 'Como se divide por um complexo?', verso: 'Multiplica-se o numerador e o denominador pelo conjugado do denominador.' },
  { tipo: 'definição', frente: 'O que é o módulo de z = a + bi?', verso: '|z| = √(a² + b²), a distância do ponto (a, b) à origem.' },
  { tipo: 'definição', frente: 'O que é o argumento de z?', verso: 'O ângulo que o segmento da origem ao ponto (a, b) forma com o eixo real positivo.' },
  { tipo: 'regra', frente: 'Qual é a forma polar?', verso: 'z = |z| · (cos θ + i sen θ), em que θ é o argumento.' },
  { tipo: 'regra', frente: 'Multiplicação na forma polar?', verso: 'Multiplicam-se os módulos e somam-se os argumentos.' },
  { tipo: 'regra', frente: 'Fórmula de De Moivre?', verso: '[r(cos θ + i sen θ)]ⁿ = rⁿ(cos nθ + i sen nθ).' },
  { tipo: 'regra', frente: 'Onde ficam as raízes n-ésimas de 1?', verso: 'Nos vértices de um polígono regular de n lados inscrito no círculo de raio 1, com um vértice em 1.' },
  { tipo: 'história', frente: 'Por que Cardano e Bombelli precisaram de i?', verso: 'A fórmula da equação cúbica passava por raízes de números negativos, mesmo quando todas as soluções eram reais. Bombelli (1572) criou regras para operar com elas.' },
  { tipo: 'história', frente: 'Quem deu o nome "i" e a fórmula famosa?', verso: 'Euler usou o símbolo i (1777) e a fórmula e^(iθ) = cos θ + i sen θ (1748). Gauss popularizou os complexos e o plano.' },
]

export default cartoes
