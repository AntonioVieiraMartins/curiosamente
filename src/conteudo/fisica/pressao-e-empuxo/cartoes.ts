import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Pressão e empuxo
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é pressão?', verso: 'A força aplicada perpendicularmente a uma superfície, dividida pela área: p = F ÷ A.' },
  { tipo: 'regra', frente: 'Qual a unidade de pressão no SI?', verso: 'O pascal (Pa): 1 Pa = 1 N/m².' },
  { tipo: 'regra', frente: 'Por que uma faca afiada corta melhor?', verso: 'Porque a área do fio é minúscula: a mesma força vira uma pressão enorme.' },
  { tipo: 'regra', frente: 'Se a área dobra (mesma força), o que acontece com a pressão?', verso: 'Cai pela metade.' },
  { tipo: 'conta', frente: 'Qual a fórmula da pressão num líquido parado?', verso: 'p = p₀ + ρ · g · h (pressão atmosférica mais a do líquido).' },
  { tipo: 'regra', frente: 'Quanto a pressão sobe na água a cada 10 metros de profundidade?', verso: 'Cerca de 1 atm.' },
  { tipo: 'regra', frente: 'Quanto vale 1 atm?', verso: 'Cerca de 101.325 Pa (≈ 10⁵ Pa), ou 760 mmHg.' },
  { tipo: 'regra', frente: 'O que diz o princípio de Pascal?', verso: 'A pressão aplicada num ponto de um líquido em equilíbrio se transmite integralmente a todos os pontos.' },
  { tipo: 'conta', frente: 'Fórmula da prensa hidráulica?', verso: 'F₁ ÷ A₁ = F₂ ÷ A₂. A força é multiplicada pela razão das áreas.' },
  { tipo: 'regra', frente: 'O que diz o princípio de Arquimedes?', verso: 'Todo corpo mergulhado num fluido recebe uma força para cima (empuxo) igual ao peso do fluido que ele desloca.' },
  { tipo: 'conta', frente: 'Fórmula do empuxo?', verso: 'E = ρ_fluido · V_deslocado · g.' },
  { tipo: 'regra', frente: 'Quando um corpo flutua, afunda ou fica no meio?', verso: 'Flutua se a densidade dele é menor que a do líquido; afunda se maior; fica "no meio" se igual.' },
  { tipo: 'regra', frente: 'Por que um navio de aço flutua?', verso: 'O casco é oco: desloca muita água, e a densidade média do navio (aço + ar) fica menor que a da água.' },
  { tipo: 'problema', frente: 'Um bloco de densidade 600 kg/m³ flutua na água (1000). Quanto fica submerso?', verso: '600 ÷ 1000 = 60% do volume.' },
  { tipo: 'história', frente: 'Quem mediu a pressão da atmosfera com mercúrio, em 1643?', verso: 'Evangelista Torricelli, inventor do barômetro.' },
]

export default cartoes
