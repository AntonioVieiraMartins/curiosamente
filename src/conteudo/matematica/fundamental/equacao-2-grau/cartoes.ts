import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Equação do 2º grau
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma equação do 2º grau?', verso: 'Uma equação que pode ser escrita como ax² + bx + c = 0, com a diferente de zero.' },
  { tipo: 'definição', frente: 'O que são as raízes da equação?', verso: 'Os valores de x que tornam a equação verdadeira.' },
  { tipo: 'regra', frente: 'Como resolver x² = 49?', verso: 'x = 7 ou x = −7. Tire a raiz e lembre-se dos dois sinais.' },
  { tipo: 'regra', frente: 'Como resolver ax² + bx = 0?', verso: 'Fatore: x(ax + b) = 0. As raízes são x = 0 e x = −b/a.' },
  { tipo: 'regra', frente: 'Qual é a fórmula de Bhaskara?', verso: 'x = (−b ± √Δ) ÷ 2a, com Δ = b² − 4ac.' },
  { tipo: 'definição', frente: 'O que é o discriminante?', verso: 'Δ = b² − 4ac. Ele diz quantas raízes reais a equação tem.' },
  { tipo: 'regra', frente: 'O que o sinal de Δ diz?', verso: 'Δ positivo: duas raízes. Δ igual a zero: uma raiz. Δ negativo: nenhuma raiz real.' },
  { tipo: 'regra', frente: 'Qual é a soma das raízes?', verso: 'S = −b/a.' },
  { tipo: 'regra', frente: 'Qual é o produto das raízes?', verso: 'P = c/a.' },
  { tipo: 'conta', frente: 'Resolva x² − 5x + 6 = 0.', verso: 'Soma 5 e produto 6: as raízes são 2 e 3.' },
  { tipo: 'regra', frente: 'Como completar o quadrado em x² + 6x?', verso: 'Some (6/2)² = 9, e fica (x + 3)².' },
  { tipo: 'pegadinha', frente: 'Posso dividir os dois lados por x em x² = 5x?', verso: 'Não: você perde a raiz x = 0. Passe tudo para um lado e fatore.' },
  { tipo: 'pegadinha', frente: 'Preciso conferir as raízes em um problema com texto?', verso: 'Sim. Uma medida não pode ser negativa, então descarte a raiz que não faz sentido.' },
  { tipo: 'história', frente: 'Como os babilônios resolviam equações do 2º grau?', verso: 'Com um método geométrico equivalente a completar o quadrado, há cerca de 4.000 anos.' },
  { tipo: 'história', frente: 'Por que o Brasil chama a fórmula de Bhaskara?', verso: 'É um costume brasileiro. Em outros países ela é só "a fórmula quadrática"; Bhaskara II viveu na Índia no século XII.' },
]

export default cartoes
