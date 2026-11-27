import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Conservação de energia
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'O que diz a conservação da energia?', verso: 'A energia total de um sistema isolado não é criada nem destruída: só muda de forma ou passa de um corpo para outro.' },
  { tipo: 'definição', frente: 'O que é energia mecânica?', verso: 'A soma da energia cinética com a potencial (gravitacional e elástica): Em = Ec + Ep.' },
  { tipo: 'regra', frente: 'Quando a energia mecânica se conserva?', verso: 'Quando só agem forças conservativas (peso, força elástica), sem atrito nem resistência do ar.' },
  { tipo: 'regra', frente: 'O que acontece com a energia mecânica quando há atrito?', verso: 'Diminui: a perda vira calor (e som). A energia total, contando o calor, continua igual.' },
  { tipo: 'conta', frente: 'Velocidade de um corpo solto de altura h (sem atrito)?', verso: 'v = √(2·g·h), pois m·g·h = ½·m·v². A massa se cancela.' },
  { tipo: 'regra', frente: 'Onde o carrinho da montanha-russa é mais rápido?', verso: 'No ponto mais baixo: ali a energia potencial é mínima e a cinética, máxima.' },
  { tipo: 'regra', frente: 'Onde o pêndulo tem velocidade zero?', verso: 'Nas pontas da oscilação: toda a energia é potencial.' },
  { tipo: 'regra', frente: 'Um carrinho largado de 20 m consegue passar de um morro de 25 m?', verso: 'Não: ele não tem energia suficiente para chegar tão alto (sem motor).' },
  { tipo: 'conta', frente: 'Energia da mola que vira altura?', verso: '½·k·x² = m·g·h.' },
  { tipo: 'regra', frente: 'Por que um moto-perpétuo é impossível?', verso: 'Sempre há perdas (atrito, ar) que viram calor, e não se pode tirar do nada mais energia do que se pôs.' },
  { tipo: 'problema', frente: 'Uma bola é solta de 5 m (g = 10, sem ar). Qual a velocidade ao chegar ao chão?', verso: 'v = √(2 × 10 × 5) = √100 = 10 m/s.' },
  { tipo: 'regra', frente: 'Para onde vai a energia perdida no atrito?', verso: 'Vira calor (aquece as superfícies) e um pouco de som.' },
  { tipo: 'regra', frente: 'Um sistema isolado pode ganhar energia do nada?', verso: 'Não: é isso que diz a conservação da energia.' },
  { tipo: 'regra', frente: 'Qual a ligação de Noether com a energia?', verso: 'A conservação da energia vem do fato de que as leis da Física não mudam com o tempo.' },
  { tipo: 'história', frente: 'Quem ajudou a formular a conservação da energia no século 19?', verso: 'Entre outros, Mayer, Joule e Helmholtz (1847).' },
]

export default cartoes
