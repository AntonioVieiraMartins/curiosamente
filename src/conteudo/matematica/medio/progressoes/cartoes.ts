import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Progressões (PA e PG)
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma progressão aritmética (PA)?', verso: 'Uma sequência em que cada termo é o anterior somado a um número fixo r, a razão.' },
  { tipo: 'regra', frente: 'Termo geral da PA?', verso: 'aₙ = a₁ + (n − 1)·r.' },
  { tipo: 'conta', frente: 'PA 3, 7, 11, ... Qual o 10º termo?', verso: 'r = 4. a₁₀ = 3 + 9·4 = 39.' },
  { tipo: 'regra', frente: 'Soma dos n primeiros termos de uma PA?', verso: 'Sₙ = n·(a₁ + aₙ) ÷ 2. É a média do primeiro e do último, vezes a quantidade.' },
  { tipo: 'conta', frente: 'Quanto vale 1 + 2 + 3 + ... + 100?', verso: '100·101 ÷ 2 = 5.050 (o truque de Gauss: 50 pares que somam 101).' },
  { tipo: 'regra', frente: 'Numa PA, quanto vale o termo do meio de três termos seguidos?', verso: 'A média dos vizinhos: aₙ = (aₙ₋₁ + aₙ₊₁) ÷ 2.' },
  { tipo: 'regra', frente: 'Quando uma PA é crescente, decrescente ou constante?', verso: 'r > 0: crescente. r < 0: decrescente. r = 0: constante.' },
  { tipo: 'definição', frente: 'O que é uma progressão geométrica (PG)?', verso: 'Uma sequência em que cada termo é o anterior multiplicado por um número fixo q, a razão.' },
  { tipo: 'regra', frente: 'Termo geral da PG?', verso: 'aₙ = a₁·qⁿ⁻¹.' },
  { tipo: 'conta', frente: 'PG 5, 10, 20, ... Qual o 6º termo?', verso: 'q = 2. a₆ = 5·2⁵ = 160.' },
  { tipo: 'regra', frente: 'Soma dos n primeiros termos de uma PG (q ≠ 1)?', verso: 'Sₙ = a₁·(qⁿ − 1) ÷ (q − 1).' },
  { tipo: 'regra', frente: 'Quando existe a soma de infinitos termos de uma PG?', verso: 'Quando −1 < q < 1. Aí vale S = a₁ ÷ (1 − q).' },
  { tipo: 'conta', frente: 'Quanto vale 8 + 4 + 2 + 1 + ... (sem fim)?', verso: 'a₁ = 8, q = 1/2: 8 ÷ (1 − 1/2) = 16.' },
  { tipo: 'regra', frente: 'Numa PG de termos positivos, quanto vale o termo do meio?', verso: 'A média geométrica dos vizinhos: aₙ² = aₙ₋₁·aₙ₊₁.' },
  { tipo: 'por quê', frente: 'Por que a PA é a "função afim" das sequências e a PG a "exponencial"?', verso: 'Na PA soma-se o mesmo valor a cada passo (reta); na PG multiplica-se pelo mesmo valor (curva exponencial).' },
  { tipo: 'história', frente: 'Qual a história de Gauss e a soma de 1 a 100?', verso: 'Diz a lenda que, ainda criança, ele somou de 1 a 100 de cabeça notando que 1 + 100, 2 + 99, ... valem 101, em 50 pares.' },
]

export default cartoes
