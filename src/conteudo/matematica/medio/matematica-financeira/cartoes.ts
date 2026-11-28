import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Matemática financeira
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que são juros?', verso: 'O "aluguel" do dinheiro: o preço de usar o dinheiro de outra pessoa durante um tempo.' },
  { tipo: 'definição', frente: 'O que são capital, taxa, tempo e montante?', verso: 'Capital (C): o valor inicial. Taxa (i): a porcentagem de juros por período. Tempo (n): quantos períodos. Montante (M): capital mais juros.' },
  { tipo: 'regra', frente: 'Fórmula dos juros simples?', verso: 'J = C·i·n e M = C·(1 + i·n). O juro é sempre calculado sobre o capital inicial.' },
  { tipo: 'conta', frente: 'Juros simples: R$ 2.000 a 3% ao mês por 5 meses. Quanto de juros?', verso: '2.000 × 0,03 × 5 = R$ 300.' },
  { tipo: 'regra', frente: 'Fórmula do montante com juros compostos?', verso: 'M = C·(1 + i)ⁿ. Os juros de cada mês entram no capital do mês seguinte (juros sobre juros).' },
  { tipo: 'conta', frente: 'R$ 1.000 a 10% ao mês por 2 meses, juros compostos?', verso: '1.000 × 1,1² = 1.000 × 1,21 = R$ 1.210.' },
  { tipo: 'por quê', frente: 'Por que juros simples formam uma PA e os compostos uma PG?', verso: 'Nos simples soma-se o mesmo juro a cada mês. Nos compostos multiplica-se o montante por (1 + i) a cada mês.' },
  { tipo: 'regra', frente: 'Qual cresce mais no longo prazo: juros simples ou compostos?', verso: 'Os compostos, e a diferença aumenta com o tempo.' },
  { tipo: 'pegadinha', frente: '2% ao mês é 24% ao ano?', verso: 'Não. Compostos: 1,02¹² − 1 ≈ 26,8% ao ano.' },
  { tipo: 'regra', frente: 'Como achar a taxa acumulada de k períodos?', verso: '(1 + i)ᵏ − 1. Ex.: 10% ao mês por 3 meses = 1,1³ − 1 = 33,1%.' },
  { tipo: 'regra', frente: 'Como se calcula um aumento ou um desconto de p%?', verso: 'Multiplique pelo fator: aumento de p% usa (1 + p/100); desconto de p% usa (1 − p/100).' },
  { tipo: 'pegadinha', frente: 'Subir 20% e depois cair 20% volta ao preço inicial?', verso: 'Não: 1,2 × 0,8 = 0,96. Fica 4% abaixo.' },
  { tipo: 'regra', frente: 'Como comparar à vista e parcelado?', verso: 'Descubra a taxa de juros escondida: a taxa que faz as parcelas "pagarem" o valor financiado.' },
  { tipo: 'regra', frente: 'Por que R$ 100 hoje valem mais que R$ 100 daqui a um ano?', verso: 'Porque hoje podem render juros, e porque a inflação reduz o poder de compra do dinheiro parado.' },
  { tipo: 'conta', frente: 'Aportes de R$ 100 no fim de cada mês, a 10% ao mês, por 3 meses. Montante?', verso: 'M = 100·(1,1³ − 1) ÷ 0,1 = R$ 331 (é a soma de uma PG: 121 + 110 + 100).' },
  { tipo: 'regra', frente: 'O que é a regra dos 72?', verso: 'Aproximação: o tempo para dobrar um valor a juros compostos é 72 ÷ (taxa em % por período).' },
  { tipo: 'regra', frente: 'Taxas equivalentes ao mês e ao ano?', verso: '(1 + anual) = (1 + mensal)¹². Ex.: 1% ao mês ≈ 12,68% ao ano.' },
  { tipo: 'regra', frente: 'Fórmula do valor presente?', verso: 'VP = VF ÷ (1 + i)ⁿ: quanto um valor futuro vale hoje.' },
]

export default cartoes
