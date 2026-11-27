import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Vetores
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um vetor?', verso: 'Uma grandeza com módulo (tamanho), direção e sentido. Desenha-se como uma seta.' },
  { tipo: 'definição', frente: 'Diferença entre grandeza escalar e vetorial?', verso: 'Escalar tem só valor (massa, tempo, temperatura). Vetorial precisa também de direção e sentido (força, velocidade, deslocamento).' },
  { tipo: 'regra', frente: 'Como achar o vetor AB?', verso: 'AB = B − A, componente por componente. Ex.: A(1, 2) e B(4, 6) dão (3, 4).' },
  { tipo: 'regra', frente: 'Como calcular o módulo de (x, y)?', verso: '√(x² + y²). É o teorema de Pitágoras.' },
  { tipo: 'regra', frente: 'Como somar vetores?', verso: 'Componente com componente. No desenho: regra do paralelogramo ou "início na ponta".' },
  { tipo: 'regra', frente: 'Como multiplicar um vetor por um número k?', verso: 'Multiplica-se cada componente por k. |k| > 1 estica, |k| < 1 encolhe, k < 0 inverte o sentido.' },
  { tipo: 'regra', frente: 'O que é um vetor unitário?', verso: 'Um vetor de módulo 1. Obtém-se dividindo o vetor pelo seu módulo.' },
  { tipo: 'definição', frente: 'O que é o produto escalar?', verso: 'u · v = x₁x₂ + y₁y₂ = |u||v| cos θ. O resultado é um número, não um vetor.' },
  { tipo: 'regra', frente: 'O que o produto escalar diz sobre os vetores?', verso: 'Positivo: ângulo agudo. Zero: perpendiculares. Negativo: ângulo obtuso.' },
  { tipo: 'regra', frente: 'Como achar o ângulo entre dois vetores?', verso: 'cos θ = (u · v) ÷ (|u||v|).' },
  { tipo: 'regra', frente: 'Como decompor uma força F a um ângulo θ do chão?', verso: 'Horizontal: F cos θ. Vertical: F sen θ.' },
  { tipo: 'regra', frente: 'Qual é a velocidade de um avião em relação ao solo?', verso: 'A soma vetorial da velocidade do avião no ar com a velocidade do vento.' },
  { tipo: 'regra', frente: 'Como se calcula o trabalho de uma força?', verso: 'Trabalho = F · d (produto escalar entre a força e o deslocamento).' },
  { tipo: 'regra', frente: 'Ponto médio de A e B?', verso: 'M = (A + B) ÷ 2, componente por componente.' },
  { tipo: 'pegadinha', frente: 'Dois vetores com a mesma direção e o mesmo módulo são iguais?', verso: 'Só se também tiverem o mesmo sentido. Vetores opostos têm mesmo módulo e direção, mas sentidos contrários.' },
  { tipo: 'história', frente: 'De onde vêm os vetores modernos?', verso: 'Do cálculo vetorial de Gibbs e Heaviside (anos 1880), a partir dos quatérnios de Hamilton. A regra do paralelogramo para forças já estava em Newton (1687).' },
]

export default cartoes
