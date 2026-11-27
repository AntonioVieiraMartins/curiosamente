import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Trabalho e energia
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é trabalho em Física?', verso: 'A energia que uma força transfere a um corpo ao deslocá-lo. Sem deslocamento, não há trabalho.' },
  { tipo: 'conta', frente: 'Qual a fórmula do trabalho de uma força constante?', verso: 'W = F · d · cos θ, com θ o ângulo entre a força e o deslocamento.' },
  { tipo: 'regra', frente: 'Qual a unidade de trabalho e de energia?', verso: 'O joule (J). 1 J = 1 N × 1 m.' },
  { tipo: 'regra', frente: 'Quando o trabalho de uma força é zero?', verso: 'Quando não há deslocamento ou quando a força é perpendicular ao deslocamento (θ = 90°).' },
  { tipo: 'regra', frente: 'Quando o trabalho é negativo?', verso: 'Quando a força aponta contra o movimento (θ > 90°). Exemplo: o atrito.' },
  { tipo: 'definição', frente: 'O que é energia?', verso: 'A capacidade de realizar trabalho. Ela não é criada nem destruída: muda de forma.' },
  { tipo: 'conta', frente: 'Fórmula da energia cinética?', verso: 'Ec = ½ · m · v².' },
  { tipo: 'regra', frente: 'Dobrando a velocidade, o que acontece com a energia cinética?', verso: 'Quadruplica (porque v está ao quadrado).' },
  { tipo: 'conta', frente: 'Fórmula da energia potencial gravitacional?', verso: 'Ep = m · g · h.' },
  { tipo: 'conta', frente: 'Fórmula da energia potencial elástica?', verso: 'Ep = ½ · k · x², com k a constante da mola e x a deformação.' },
  { tipo: 'regra', frente: 'O que diz o teorema trabalho–energia cinética?', verso: 'O trabalho da força resultante é igual à variação da energia cinética: W = ΔEc.' },
  { tipo: 'conta', frente: 'Fórmula da potência média?', verso: 'P = W ÷ t (trabalho dividido pelo tempo).' },
  { tipo: 'regra', frente: 'Qual a unidade de potência?', verso: 'O watt (W). 1 W = 1 J/s.' },
  { tipo: 'problema', frente: 'Uma força de 20 N desloca um corpo 5 m na direção da força. Qual o trabalho?', verso: 'W = 20 × 5 = 100 J.' },
  { tipo: 'história', frente: 'Quem deu nome às unidades joule e watt?', verso: 'James Prescott Joule (estudou o calor e o trabalho) e James Watt (aperfeiçoou a máquina a vapor).' },
]

export default cartoes
