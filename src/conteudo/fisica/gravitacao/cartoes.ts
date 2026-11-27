import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Gravitação
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'O que diz a lei da gravitação universal?', verso: 'Dois corpos quaisquer se atraem com uma força proporcional ao produto das massas e inversamente proporcional ao quadrado da distância.' },
  { tipo: 'conta', frente: 'Qual a fórmula da gravitação universal?', verso: 'F = G · m₁ · m₂ ÷ d².' },
  { tipo: 'definição', frente: 'O que é G?', verso: 'A constante gravitacional, G ≈ 6,67 × 10⁻¹¹ N·m²/kg². É a mesma em todo o universo.' },
  { tipo: 'regra', frente: 'Se a distância dobra, o que acontece com a força de gravidade?', verso: 'Fica 4 vezes menor (inverso do quadrado).' },
  { tipo: 'regra', frente: 'Se uma das massas dobra, o que acontece com a força?', verso: 'Dobra.' },
  { tipo: 'regra', frente: 'As duas forças da gravidade entre dois corpos são iguais?', verso: 'Sim. Pela 3ª lei de Newton, a Terra puxa a Lua com a mesma força com que a Lua puxa a Terra.' },
  { tipo: 'conta', frente: 'Como calcular g na superfície de um astro?', verso: 'g = G · M ÷ R², com M a massa do astro e R o seu raio.' },
  { tipo: 'regra', frente: 'Quem mediu o valor de G e quando?', verso: 'Henry Cavendish, com uma balança de torção, em 1798. Muitas vezes se diz que ele "pesou a Terra".' },
  { tipo: 'regra', frente: 'Por que a Lua não cai na Terra?', verso: 'Ela cai o tempo todo, mas com tanta velocidade para o lado que "erra" o chão e fica em órbita.' },
  { tipo: 'conta', frente: 'Qual a velocidade de uma órbita circular?', verso: 'v = √(G·M ÷ r), com r a distância ao centro do astro.' },
  { tipo: 'regra', frente: 'Por que os astronautas flutuam na ISS?', verso: 'Estão em queda livre junto com a estação. A gravidade lá é cerca de 90% da de cima.' },
  { tipo: 'regra', frente: 'O que diz a 3ª lei de Kepler?', verso: 'O quadrado do período é proporcional ao cubo do raio médio da órbita (T² = a³, com T em anos e a em UA).' },
  { tipo: 'regra', frente: 'O que diz a 1ª lei de Kepler?', verso: 'Os planetas giram em elipses, com o Sol num dos focos.' },
  { tipo: 'regra', frente: 'O que é um satélite geoestacionário?', verso: 'Um satélite com período de 24 h sobre o equador, a cerca de 35.800 km de altitude: parece parado no céu.' },
  { tipo: 'história', frente: 'Quem publicou a lei da gravitação universal e quando?', verso: 'Isaac Newton, nos Principia, em 1687.' },
]

export default cartoes
