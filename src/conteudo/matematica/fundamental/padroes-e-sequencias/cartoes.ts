import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Padrões e sequências
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma sequência?', verso: 'Uma lista de números (ou figuras) em ordem. Cada um é um termo, e a posição importa.' },
  { tipo: 'definição', frente: 'O que é um termo de uma sequência?', verso: 'Cada elemento da lista. O 1º termo é a₁, o 2º é a₂, e o de posição n é aₙ.' },
  { tipo: 'regra', frente: 'Como é uma sequência que soma sempre o mesmo número?', verso: 'Chama-se aritmética. O número somado é a razão r. Exemplo: 3, 7, 11, 15 (r = 4).' },
  { tipo: 'regra', frente: 'Qual é o termo geral de uma sequência aritmética?', verso: 'aₙ = a₁ + (n − 1) · r. Do 1º termo ao n-ésimo há n − 1 passos de tamanho r.' },
  { tipo: 'regra', frente: 'Como é uma sequência que multiplica sempre pelo mesmo número?', verso: 'Chama-se geométrica. O número é a razão q. Exemplo: 2, 6, 18, 54 (q = 3).' },
  { tipo: 'regra', frente: 'Qual é o termo geral de uma sequência geométrica?', verso: 'aₙ = a₁ · qⁿ⁻¹. São n − 1 multiplicações por q.' },
  { tipo: 'definição', frente: 'Qual é a diferença entre regra recursiva e termo geral?', verso: 'A recursiva ensina a ir de um termo ao próximo. O termo geral dá o termo de qualquer posição direto.' },
  { tipo: 'conta', frente: 'Quantos palitos formam n quadrados lado a lado?', verso: '3n + 1. O primeiro usa 4 e cada novo usa mais 3.' },
  { tipo: 'conta', frente: 'Quanto é 1 + 2 + 3 + … + 100?', verso: '5.050. Cem números em 50 pares de soma 101: 50 · 101.' },
  { tipo: 'regra', frente: 'Qual é a fórmula da soma 1 + 2 + … + n?', verso: 'n(n + 1)/2. É o número triangular de posição n.' },
  { tipo: 'regra', frente: 'Como se forma a sequência de Fibonacci?', verso: 'Começa com 1, 1 e cada termo é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8, 13…' },
  { tipo: 'pegadinha', frente: 'Ver três ou quatro termos basta para ter certeza do padrão?', verso: 'Não. 1, 2, 4, 8, 16 e o próximo, no círculo cortado por cordas, é 31, não 32. Um padrão precisa de uma regra que explique.' },
  { tipo: 'pegadinha', frente: 'Qual é o termo de posição n em 5, 8, 11, 14? Por que n · 3 + 5 está errado?', verso: 'O certo é 3n + 2. Com n = 1 a fórmula tem que dar 5, e 3 + 5 = 8 erra.' },
  { tipo: 'história', frente: 'O que Fibonacci perguntou sobre coelhos em 1202?', verso: 'Quantos pares nascem em um ano se cada par gera um novo par por mês a partir do 2º mês. A resposta é a sequência 1, 1, 2, 3, 5…' },
  { tipo: 'história', frente: 'Qual é a história de Gauss e a soma de 1 a 100?', verso: 'Conta-se que, ainda menino, ele juntou os números em pares de soma 101 e achou 5.050 em segundos.' },
]

export default cartoes
