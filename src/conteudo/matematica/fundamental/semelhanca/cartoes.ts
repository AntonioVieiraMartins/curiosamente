import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Semelhança e Teorema de Tales
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Quando duas figuras são semelhantes?', verso: 'Quando têm os mesmos ângulos e os lados correspondentes são proporcionais. Uma é a ampliação ou redução da outra.' },
  { tipo: 'definição', frente: 'O que é a razão de semelhança?', verso: 'O número k pelo qual se multiplicam os lados da figura original para obter a cópia.' },
  { tipo: 'regra', frente: 'Semelhante é o mesmo que congruente?', verso: 'Não. Congruentes têm o mesmo tamanho (k = 1). Semelhantes podem ter tamanhos diferentes.' },
  { tipo: 'regra', frente: 'Como muda o perímetro numa semelhança de razão k?', verso: 'Fica multiplicado por k.' },
  { tipo: 'regra', frente: 'Como muda a área numa semelhança de razão k?', verso: 'Fica multiplicada por k².' },
  { tipo: 'regra', frente: 'Como muda o volume numa semelhança de razão k?', verso: 'Fica multiplicado por k³.' },
  { tipo: 'regra', frente: 'Qual é o caso AA de semelhança?', verso: 'Se dois triângulos têm dois ângulos iguais, são semelhantes (o terceiro também é igual).' },
  { tipo: 'regra', frente: 'Qual é o caso LLL de semelhança?', verso: 'Se os três lados de um são proporcionais aos três do outro, os triângulos são semelhantes.' },
  { tipo: 'regra', frente: 'Qual é o caso LAL de semelhança?', verso: 'Dois lados proporcionais e o ângulo entre eles igual.' },
  { tipo: 'regra', frente: 'O que diz o Teorema de Tales?', verso: 'Retas paralelas cortadas por duas transversais determinam segmentos proporcionais: a/b = c/d.' },
  { tipo: 'conta', frente: 'Sombra de uma pessoa de 1,8 m: 2,4 m. Sombra de uma árvore: 8 m. Altura da árvore?', verso: 'H ÷ 8 = 1,8 ÷ 2,4, então H = 6 m.' },
  { tipo: 'regra', frente: 'O que é escala 1:50.000?', verso: '1 cm no mapa representa 50.000 cm (500 m) na realidade.' },
  { tipo: 'pegadinha', frente: 'Dobrei os lados. A área dobra?', verso: 'Não. A área fica 4 vezes maior e o volume, 8 vezes.' },
  { tipo: 'história', frente: 'Como Tales teria medido a altura de uma pirâmide?', verso: 'Esperando a hora em que a sombra de uma vara se igualasse à sua altura; então a sombra da pirâmide também era igual à altura dela.' },
  { tipo: 'história', frente: 'O que é a triangulação usada em mapas?', verso: 'Medir um lado e vários ângulos para achar distâncias por triângulos semelhantes, sem medir tudo. Gemma Frisius a propôs em 1533.' },
]

export default cartoes
