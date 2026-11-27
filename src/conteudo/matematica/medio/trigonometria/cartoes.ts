import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Trigonometria
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é trigonometria?', verso: 'A parte da matemática que liga ângulos e lados de triângulos. Em grego, "medida de triângulos".' },
  { tipo: 'regra', frente: 'Seno de um ângulo agudo (triângulo retângulo)?', verso: 'sen = cateto oposto ÷ hipotenusa.' },
  { tipo: 'regra', frente: 'Cosseno de um ângulo agudo?', verso: 'cos = cateto adjacente ÷ hipotenusa.' },
  { tipo: 'regra', frente: 'Tangente de um ângulo agudo?', verso: 'tan = cateto oposto ÷ cateto adjacente (também sen ÷ cos).' },
  { tipo: 'pegadinha', frente: 'Por que seno, cosseno e tangente dependem só do ângulo?', verso: 'Porque triângulos retângulos com o mesmo ângulo são semelhantes: as razões entre os lados são as mesmas, em qualquer tamanho.' },
  { tipo: 'regra', frente: 'Relação fundamental da trigonometria?', verso: 'sen² θ + cos² θ = 1 (é o Pitágoras com hipotenusa 1).' },
  { tipo: 'regra', frente: 'Ângulos complementares: qual a relação entre seno e cosseno?', verso: 'sen θ = cos (90° − θ). O seno de um ângulo é o cosseno do que falta para 90°.' },
  { tipo: 'conta', frente: 'sen 30°, cos 30°, tan 30°?', verso: '1/2, √3/2 e √3/3.' },
  { tipo: 'conta', frente: 'sen 45°, cos 45°, tan 45°?', verso: '√2/2, √2/2 e 1.' },
  { tipo: 'conta', frente: 'sen 60°, cos 60°, tan 60°?', verso: '√3/2, 1/2 e √3.' },
  { tipo: 'regra', frente: 'Como medir a altura de um prédio com um ângulo de elevação?', verso: 'altura acima dos olhos = distância × tan(ângulo). Some a altura dos olhos.' },
  { tipo: 'regra', frente: 'Lei dos cossenos?', verso: 'c² = a² + b² − 2·a·b·cos γ, com γ o ângulo entre a e b. Em 90° vira Pitágoras.' },
  { tipo: 'regra', frente: 'Lei dos senos?', verso: 'a ÷ sen A = b ÷ sen B = c ÷ sen C = 2R (R é o raio da circunferência circunscrita).' },
  { tipo: 'regra', frente: 'Quando usar a lei dos senos e quando a dos cossenos?', verso: 'Senos: quando você conhece um lado e o ângulo oposto a ele. Cossenos: dois lados e o ângulo entre eles, ou os três lados.' },
  { tipo: 'história', frente: 'Quem é chamado de "pai da trigonometria"?', verso: 'Hiparco de Niceia (século 2 a.C.), que montou uma tabela de cordas.' },
  { tipo: 'história', frente: 'Como Eratóstenes estimou a circunferência da Terra?', verso: 'Pelo ângulo da sombra em Alexandria (cerca de 7,2°, um cinquenta avos do círculo) e a distância até Siena, onde o Sol ficava a pino.' },
]

export default cartoes
