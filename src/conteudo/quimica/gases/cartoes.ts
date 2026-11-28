import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Os gases
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é a pressão de um gás?', verso: 'O efeito das batidas das moléculas nas paredes do recipiente.' },
  { tipo: 'regra', frente: 'Por que usar kelvin nas leis dos gases?', verso: 'O kelvin começa no zero absoluto; só nele as proporções fazem sentido. K = °C + 273.' },
  { tipo: 'conta', frente: 'Quanto vale 1 atm?', verso: '760 mmHg, ou cerca de 101 kPa.' },
  { tipo: 'regra', frente: 'Lei de Boyle?', verso: 'Com temperatura constante: P₁V₁ = P₂V₂. Volume pela metade, pressão em dobro.' },
  { tipo: 'regra', frente: 'Lei de Charles?', verso: 'Com pressão constante: V₁/T₁ = V₂/T₂. O balão murcha no frio.' },
  { tipo: 'regra', frente: 'Lei de Gay-Lussac?', verso: 'Com volume constante: P₁/T₁ = P₂/T₂. Lata de spray no fogo pode explodir.' },
  { tipo: 'regra', frente: 'Equação geral dos gases?', verso: 'P₁V₁/T₁ = P₂V₂/T₂, para a mesma quantidade de gás.' },
  { tipo: 'regra', frente: 'Equação de Clapeyron?', verso: 'PV = nRT, com R = 0,082 atm·L/(mol·K).' },
  { tipo: 'conta', frente: 'Volume de 1 mol de gás a 1 atm e 273 K?', verso: 'Cerca de 22,4 L.' },
  { tipo: 'regra', frente: 'Lei de Dalton das pressões parciais?', verso: 'A pressão total de uma mistura é a soma das pressões de cada gás.' },
  { tipo: 'conta', frente: 'Composição do ar?', verso: 'Cerca de 78% de N₂, 21% de O₂ e quase 1% de argônio.' },
  { tipo: 'regra', frente: 'Quais gases sobem no ar?', verso: 'Os de massa molar menor que uns 29 g/mol, como hélio e metano. Os maiores, como CO₂ e gás de botijão, descem.' },
  { tipo: 'pegadinha', frente: 'Por que calibrar o pneu frio?', verso: 'Ao rodar, ele esquenta e a pressão sobe (Gay-Lussac). A medida no quente engana.' },
  { tipo: 'história', frente: 'Como Boyle estudou os gases?', verso: 'Com um tubo de vidro em J e mercúrio, prendendo uma bolha de ar. Publicou em 1662.' },
]

export default cartoes
