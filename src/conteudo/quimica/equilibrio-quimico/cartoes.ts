import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Equilíbrio químico
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma reação reversível?', verso: 'Uma reação em que os produtos também reagem e refazem os reagentes. Escreve-se com ⇌.' },
  { tipo: 'definição', frente: 'O que é equilíbrio químico?', verso: 'O estado em que as velocidades da reação direta e da inversa são iguais; as concentrações ficam constantes.' },
  { tipo: 'pegadinha', frente: 'No equilíbrio, as concentrações ficam iguais?', verso: 'Não. Ficam constantes. O que se iguala são as velocidades.' },
  { tipo: 'regra', frente: 'Como escrever K?', verso: 'Produtos em cima, reagentes embaixo, cada concentração elevada ao seu coeficiente. Sólidos e líquidos puros ficam fora.' },
  { tipo: 'regra', frente: 'O que o valor de K indica?', verso: 'K grande: quase tudo produto. K pequeno: quase tudo reagente. K não diz nada sobre a velocidade.' },
  { tipo: 'regra', frente: 'Como usar Q?', verso: 'Q < K: vai para a direita. Q > K: vai para a esquerda. Q = K: equilíbrio.' },
  { tipo: 'regra', frente: 'O que diz o princípio de Le Chatelier?', verso: 'Um equilíbrio perturbado se desloca no sentido de diminuir a perturbação.' },
  { tipo: 'regra', frente: 'Efeito da concentração?', verso: 'Mais reagente ou menos produto: direita. Mais produto ou menos reagente: esquerda.' },
  { tipo: 'regra', frente: 'Efeito da pressão?', verso: 'Aumentar a pressão favorece o lado com menos mols de gás.' },
  { tipo: 'regra', frente: 'Efeito da temperatura?', verso: 'Esquentar favorece o sentido endotérmico; esfriar, o exotérmico. Só a temperatura muda o K.' },
  { tipo: 'pegadinha', frente: 'O catalisador desloca o equilíbrio?', verso: 'Não. Só faz chegar mais rápido ao mesmo equilíbrio.' },
  { tipo: 'regra', frente: 'Como a indústria produz mais amônia?', verso: 'Pressão alta, temperatura moderada (uns 400 a 450 °C), catalisador de ferro e retirada da amônia formada.' },
  { tipo: 'história', frente: 'O que Berthollet viu no Egito?', verso: 'Uma reação de laboratório acontecendo ao contrário nos lagos de natrão, por causa do excesso de sal.' },
  { tipo: 'história', frente: 'Quem descobriu a lei da ação das massas?', verso: 'Cato Guldberg e Peter Waage, em 1864.' },
]

export default cartoes
