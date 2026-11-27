import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Funções definidas por partes
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma função definida por partes?', verso: 'Uma função com várias regras, cada uma valendo para um pedaço do domínio.' },
  { tipo: 'regra', frente: 'Como calcular f(a) numa função por partes?', verso: 'Descubra em qual pedaço o a cai e use só a regra desse pedaço.' },
  { tipo: 'regra', frente: 'No gráfico, o que significa a bolinha vazia?', verso: 'Aquele ponto não pertence àquele pedaço (a regra não vale ali).' },
  { tipo: 'regra', frente: 'E a bolinha cheia?', verso: 'O ponto pertence ao gráfico: ali a função vale aquele número.' },
  { tipo: 'regra', frente: 'Quando o gráfico de uma função por partes é "sem pulo"?', verso: 'Quando os pedaços se encontram: os valores vindos dos dois lados são iguais ao valor no ponto de troca.' },
  { tipo: 'conta', frente: 'Para f(x) = 3x − 1 se x < 2 e f(x) = x + k se x ≥ 2, qual k torna o gráfico sem pulo?', verso: 'Pela esquerda dá 3·2 − 1 = 5. Então 2 + k = 5 e k = 3.' },
  { tipo: 'regra', frente: 'Como se escreve |x − a| por partes?', verso: 'x − a se x ≥ a; a − x se x < a.' },
  { tipo: 'pegadinha', frente: 'Num imposto por faixas, a alíquota maior vale para a renda toda?', verso: 'Não. Cada faixa paga a sua alíquota só sobre a parte da renda que cai nela.' },
  { tipo: 'regra', frente: 'Como calcular um imposto progressivo?', verso: 'Some, faixa por faixa: (parte da renda na faixa) × (alíquota da faixa).' },
  { tipo: 'regra', frente: 'Por que o gráfico de um imposto por faixas é uma linha quebrada, e não em degraus?', verso: 'Porque o imposto cresce de forma contínua; só a inclinação (a alíquota) muda em cada faixa.' },
  { tipo: 'regra', frente: 'O que é uma função em degraus?', verso: 'Uma função constante em cada pedaço e que dá saltos entre eles, como o preço do estacionamento por hora iniciada.' },
  { tipo: 'conta', frente: 'Estacionamento: R$ 8 na 1ª hora e R$ 4 por hora iniciada depois. Preço de 61 minutos?', verso: '2 horas iniciadas: 8 + 4 = R$ 12.' },
  { tipo: 'regra', frente: 'O que fazem as funções piso ⌊x⌋ e teto ⌈x⌉?', verso: 'Piso: o maior inteiro menor ou igual a x. Teto: o menor inteiro maior ou igual a x.' },
  { tipo: 'pegadinha', frente: 'Quanto vale ⌊−2,5⌋?', verso: '−3, e não −2: o piso é o maior inteiro que não passa de −2,5.' },
  { tipo: 'conta', frente: 'Como resolver f(x) = b numa função por partes?', verso: 'Resolva a equação em cada pedaço e só aceite as respostas que caem dentro do próprio pedaço.' },
  { tipo: 'história', frente: 'Quem usou colchetes [x] para a parte inteira, em 1808?', verso: 'Carl Friedrich Gauss. Os nomes "piso" e "teto" vieram de Kenneth Iverson, em 1962.' },
]

export default cartoes
