import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Ciclo trigonométrico e ondas
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é o ciclo trigonométrico?', verso: 'Um círculo de raio 1 com centro na origem. O ponto que gira nele tem coordenadas (cos θ, sen θ).' },
  { tipo: 'regra', frente: 'No ciclo, o que é o cosseno e o que é o seno?', verso: 'Cosseno é a coordenada horizontal (x) e seno é a coordenada vertical (y) do ponto.' },
  { tipo: 'definição', frente: 'O que é um radiano?', verso: 'O ângulo cujo arco tem o mesmo comprimento do raio. Vale cerca de 57,3°.' },
  { tipo: 'regra', frente: 'Quantos radianos tem meia volta? E uma volta?', verso: 'Meia volta: π rad (180°). Volta inteira: 2π rad (360°).' },
  { tipo: 'regra', frente: 'Como converter graus em radianos?', verso: 'Multiplique por π e divida por 180. Exemplo: 60° = π/3 rad.' },
  { tipo: 'regra', frente: 'Comprimento de um arco?', verso: 'arco = θ · r, com θ em radianos.' },
  { tipo: 'regra', frente: 'Sinais do seno e do cosseno por quadrante?', verso: '1º: + e +. 2º: seno + e cosseno −. 3º: − e −. 4º: seno − e cosseno +.' },
  { tipo: 'conta', frente: 'sen e cos de 0°, 90°, 180° e 270°?', verso: '0°: 0 e 1. 90°: 1 e 0. 180°: 0 e −1. 270°: −1 e 0.' },
  { tipo: 'regra', frente: 'Como reduzir um ângulo ao primeiro quadrante?', verso: 'No 2º: 180° − θ. No 3º: θ − 180°. No 4º: 360° − θ. Depois ajuste o sinal pelo quadrante.' },
  { tipo: 'regra', frente: 'Qual o período de seno e cosseno?', verso: '2π (360°): depois de uma volta, os valores se repetem.' },
  { tipo: 'regra', frente: 'Em y = D + A·sen(B·(x − C)), o que cada letra faz?', verso: 'A: amplitude. B: aperto (período 2π ÷ B). C: deslocamento horizontal. D: nível médio.' },
  { tipo: 'pegadinha', frente: 'Cosseno e seno são ondas diferentes?', verso: 'Têm o mesmo formato. O cosseno é o seno adiantado em 90° (π/2): cos x = sen(x + π/2).' },
  { tipo: 'regra', frente: 'Frequência e período de um som?', verso: 'Período = 1 ÷ frequência. 440 Hz: período de cerca de 2,27 ms.' },
  { tipo: 'regra', frente: 'O que são batimentos?', verso: 'Quando dois sons de frequências parecidas se somam, o volume pulsa. Batimentos por segundo = diferença das frequências.' },
  { tipo: 'história', frente: 'O que Fourier descobriu sobre ondas?', verso: 'Em 1822 ele mostrou que sinais periódicos podem ser escritos como soma de senos e cossenos. É a base do áudio digital.' },
  { tipo: 'história', frente: 'De onde vem a palavra "radiano"?', verso: 'A ideia é de Roger Cotes (1714). O nome apareceu impresso em 1873, em questões de James Thomson.' },
  { tipo: 'regra', frente: 'Qual é a relação fundamental da trigonometria?', verso: 'sen² θ + cos² θ = 1, para qualquer ângulo. É Pitágoras no ciclo de raio 1.' },
  { tipo: 'definição', frente: 'O que é a tangente no ciclo?', verso: 'tg θ = sen θ ÷ cos θ: a altura onde a reta do ângulo corta o eixo das tangentes (x = 1). Não existe em 90° e 270°; período 180°.' },
  { tipo: 'regra', frente: 'Fórmulas de sen(a + b) e cos(a + b)?', verso: 'sen(a + b) = sen a cos b + cos a sen b. cos(a + b) = cos a cos b − sen a sen b.' },
  { tipo: 'regra', frente: 'Fórmulas do arco duplo?', verso: 'sen 2a = 2 sen a cos a. cos 2a = cos² a − sen² a = 1 − 2 sen² a = 2 cos² a − 1.' },
  { tipo: 'conta', frente: 'Todas as soluções de sen x = 1/2?', verso: 'x = 30° + k·360° ou x = 150° + k·360°, com k inteiro.' },
]

export default cartoes
