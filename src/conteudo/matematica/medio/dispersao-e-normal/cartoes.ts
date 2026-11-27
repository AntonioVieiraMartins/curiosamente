import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Dispersão e distribuição normal
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é dispersão?', verso: 'O quanto os dados se espalham em volta do centro. Duas turmas com a mesma média podem ter dispersões muito diferentes.' },
  { tipo: 'regra', frente: 'O que é amplitude?', verso: 'Maior valor menos menor valor. Simples, mas só olha os extremos.' },
  { tipo: 'regra', frente: 'O que é desvio de um valor?', verso: 'A distância (com sinal) dele até a média: valor − média. A soma dos desvios é sempre 0.' },
  { tipo: 'regra', frente: 'Como se calcula a variância?', verso: 'Média dos desvios ao quadrado: soma de (valor − média)² ÷ quantidade.' },
  { tipo: 'regra', frente: 'Como se calcula o desvio padrão?', verso: 'Raiz quadrada da variância. Tem a mesma unidade dos dados.' },
  { tipo: 'conta', frente: 'Dados 2, 4, 4, 4, 5, 5, 7, 9: média, variância e desvio padrão?', verso: 'Média 5, variância 4, desvio padrão 2.' },
  { tipo: 'regra', frente: 'O que acontece com o desvio padrão ao somar 10 a todos os dados?', verso: 'Nada. Somar uma constante desloca tudo, sem mudar o espalhamento.' },
  { tipo: 'regra', frente: 'E ao multiplicar todos os dados por 3?', verso: 'O desvio padrão também fica multiplicado por 3.' },
  { tipo: 'definição', frente: 'O que é a distribuição normal?', verso: 'A curva em forma de sino, simétrica, com média no centro. Aparece em alturas, erros de medida e médias de muitas coisas.' },
  { tipo: 'regra', frente: 'Qual é a regra 68–95–99,7?', verso: 'Numa normal, cerca de 68% dos dados ficam a até 1 desvio da média, 95% a até 2 e 99,7% a até 3.' },
  { tipo: 'regra', frente: 'O que é o escore z?', verso: 'z = (valor − média) ÷ desvio padrão: quantos desvios o valor está acima (+) ou abaixo (−) da média.' },
  { tipo: 'conta', frente: 'QI com média 100 e desvio 15: quem tem 130 está a quantos desvios?', verso: '(130 − 100) ÷ 15 = 2 desvios acima da média: z = 2 (percentil cerca de 97,7).' },
  { tipo: 'regra', frente: 'O que o tabuleiro de Galton mostra?', verso: 'Muitas escolhas pequenas de esquerda ou direita, somadas, formam um sino. É a base do teorema central do limite.' },
  { tipo: 'regra', frente: 'O que diz o teorema central do limite?', verso: 'A média de muitos valores independentes tende a seguir uma normal, qualquer que seja a distribuição original.' },
  { tipo: 'pegadinha', frente: 'Todo dado é normal?', verso: 'Não. Renda, por exemplo, tem cauda longa para a direita. Usar a regra 68–95–99,7 fora da normal engana.' },
  { tipo: 'história', frente: 'Quem estudou a curva normal?', verso: 'De Moivre (1733), Gauss (1809, erros de medida) e Laplace. O nome "desvio padrão" é de Karl Pearson (1893).' },
]

export default cartoes
