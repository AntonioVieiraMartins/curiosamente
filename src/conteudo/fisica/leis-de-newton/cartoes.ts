import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula As leis de Newton
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'O que diz a 1ª lei de Newton (inércia)?', verso: 'Sem força resultante, um corpo parado continua parado e um corpo em movimento continua em linha reta, com velocidade constante.' },
  { tipo: 'definição', frente: 'O que é inércia?', verso: 'A tendência de um corpo de manter o seu estado de movimento. Quanto maior a massa, maior a inércia.' },
  { tipo: 'definição', frente: 'O que é força resultante?', verso: 'A soma (com sinal) de todas as forças que agem sobre o corpo.' },
  { tipo: 'conta', frente: 'Qual a fórmula da 2ª lei?', verso: 'F = m × a. A força resultante é a massa vezes a aceleração.' },
  { tipo: 'definição', frente: 'O que é 1 newton (N)?', verso: 'A força que dá a um corpo de 1 kg a aceleração de 1 m/s². 1 N = 1 kg·m/s².' },
  { tipo: 'regra', frente: 'Se dobro a força, o que acontece com a aceleração?', verso: 'Dobra (a massa fica igual).' },
  { tipo: 'regra', frente: 'Se dobro a massa e mantenho a força, o que acontece com a aceleração?', verso: 'Cai pela metade.' },
  { tipo: 'regra', frente: 'O que diz a 3ª lei de Newton (ação e reação)?', verso: 'Se A empurra B, B empurra A com força igual e de sentido oposto. As duas forças agem em corpos diferentes.' },
  { tipo: 'regra', frente: 'Por que ação e reação não se cancelam?', verso: 'Porque agem em corpos diferentes. Só se cancelam forças que agem no mesmo corpo.' },
  { tipo: 'conta', frente: 'Qual a fórmula do peso?', verso: 'P = m × g. Na Terra, g ≈ 9,8 m/s² (usamos 10 nas contas rápidas).' },
  { tipo: 'regra', frente: 'Qual a diferença entre massa e peso?', verso: 'Massa (kg) é a quantidade de matéria e não muda de lugar. Peso (N) é a força da gravidade e muda com o astro.' },
  { tipo: 'problema', frente: 'Uma força de 30 N age num corpo de 6 kg. Qual a aceleração?', verso: 'a = 30 ÷ 6 = 5 m/s².' },
  { tipo: 'problema', frente: 'Qual o peso de uma pessoa de 60 kg na Terra (g = 10)?', verso: 'P = 60 × 10 = 600 N.' },
  { tipo: 'regra', frente: 'O que é a força normal?', verso: 'A força que a superfície faz sobre o corpo, perpendicular a ela. Sobre o chão plano, equilibra o peso.' },
  { tipo: 'história', frente: 'Quando e onde Newton publicou as três leis?', verso: 'Nos Principia, em 1687, no Reino Unido.' },
  { tipo: 'regra', frente: 'O que a balança mostra num elevador acelerando para cima? E para baixo?', verso: 'Para cima: N = m·(g + a). Para baixo: N = m·(g − a). Em queda livre, zero.' },
  { tipo: 'regra', frente: 'Como achar a tração em dois blocos ligados por um fio?', verso: 'a = F ÷ massa total; depois, no bloco que só o fio puxa, T = m · a.' },
  { tipo: 'regra', frente: 'Polia fixa e polia móvel: qual a força para erguer um peso P?', verso: 'Fixa: F = P (só muda a direção). Cada móvel divide por 2: F = P ÷ 2ⁿ.' },
  { tipo: 'conta', frente: 'Qual a lei de Hooke?', verso: 'F = k · x: a força da mola é proporcional à deformação x.' },
]

export default cartoes
