import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Estequiometria
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é estequiometria?', verso: 'O cálculo das quantidades de reagentes e produtos numa reação, a partir da equação balanceada.' },
  { tipo: 'regra', frente: 'O que os coeficientes indicam?', verso: 'A proporção em mol (e em moléculas). Em 2 H₂ + O₂ → 2 H₂O: 2 mol, 1 mol, 2 mol.' },
  { tipo: 'regra', frente: 'Qual o caminho de uma conta de massa?', verso: 'Gramas → mol (÷ massa molar) → proporção → mol → gramas (× massa molar).' },
  { tipo: 'conta', frente: 'Quantos gramas de CO₂ saem de 16 g de CH₄?', verso: '16 g é 1 mol de CH₄, que forma 1 mol de CO₂ = 44 g.' },
  { tipo: 'conta', frente: 'Quanto ocupa 1 mol de gás?', verso: '22,4 L a 0 °C e 1 atm (CNTP); cerca de 24,5 L a 25 °C.' },
  { tipo: 'regra', frente: 'Como os gases reagem em volume?', verso: 'Na mesma proporção dos coeficientes (Gay-Lussac): 2 L de H₂ com 1 L de O₂.' },
  { tipo: 'definição', frente: 'O que é reagente limitante?', verso: 'O que acaba primeiro e decide quanto produto se forma. O que sobra é o reagente em excesso.' },
  { tipo: 'regra', frente: 'Como achar o limitante?', verso: 'Divida os mols de cada reagente pelo coeficiente. O menor resultado é o limitante.' },
  { tipo: 'definição', frente: 'O que é pureza?', verso: 'A porcentagem da matéria-prima que é a substância que reage.' },
  { tipo: 'definição', frente: 'O que é rendimento?', verso: 'A porcentagem do produto máximo teórico que se obtém de verdade.' },
  { tipo: 'conta', frente: 'Rendimento de 50 g esperados e 40 g obtidos?', verso: '40 ÷ 50 = 80%.' },
  { tipo: 'conta', frente: 'Mol numa solução?', verso: 'mol = concentração (mol/L) × volume (L).' },
  { tipo: 'história', frente: 'Quem criou a palavra estequiometria?', verso: 'Jeremias Richter, em 1792.' },
  { tipo: 'história', frente: 'O que Avogadro propôs em 1811?', verso: 'Que volumes iguais de gases, na mesma temperatura e pressão, têm o mesmo número de moléculas.' },
]

export default cartoes
