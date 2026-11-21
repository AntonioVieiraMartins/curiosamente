import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Ciclos da água, do carbono e do nitrogênio
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'Por que a matéria circula e a energia não?', verso: 'Os átomos são reaproveitados sem parar. A energia, depois de usada, vira calor e se perde, e precisa vir sempre do Sol.' },
  { tipo: 'regra', frente: 'Quais são as etapas do ciclo da água?', verso: 'Evaporação (e transpiração), condensação, precipitação, escoamento e infiltração.' },
  { tipo: 'regra', frente: 'Qual a fonte de energia do ciclo da água?', verso: 'O Sol, que evapora a água. A gravidade a faz cair e escorrer.' },
  { tipo: 'conta', frente: 'Quanta da água da Terra é doce?', verso: 'Cerca de 2,5%. E a maior parte dela está em geleiras e no subsolo. Rios e lagos têm cerca de 1% da água doce.' },
  { tipo: 'definição', frente: 'O que é transpiração das plantas?', verso: 'A água que sobe pelas raízes e sai como vapor pelas folhas. Florestas devolvem muito vapor ao ar.' },
  { tipo: 'regra', frente: 'Como o carbono sai do ar e entra nos seres vivos?', verso: 'Pela fotossíntese: plantas e algas pegam CO₂ do ar e fazem açúcar. O carbono passa para quem as come.' },
  { tipo: 'regra', frente: 'Como o carbono volta para o ar?', verso: 'Pela respiração, pela decomposição, pelas queimadas e pela queima de combustíveis.' },
  { tipo: 'por quê', frente: 'Por que queimar combustíveis fósseis aumenta o CO₂?', verso: 'Eles guardam carbono de seres que viveram há centenas de milhões de anos. Ao queimar, esse carbono antigo vai todo para o ar de uma vez.' },
  { tipo: 'conta', frente: 'Como mudou o CO₂ do ar?', verso: 'Era cerca de 280 ppm antes da indústria e passou de 420 ppm hoje, cerca de 50% a mais.' },
  { tipo: 'definição', frente: 'O que é fixação do nitrogênio?', verso: 'Transformar o N₂ do ar (que quase nenhum ser usa) em amônia. Feita por bactérias, raios e fábricas de adubo.' },
  { tipo: 'regra', frente: 'Quais são as etapas do ciclo do nitrogênio?', verso: 'Fixação, nitrificação, absorção pelas plantas, amonificação (decomposição) e desnitrificação, que devolve N₂ ao ar.' },
  { tipo: 'regra', frente: 'Por que a soja quase não precisa de adubo nitrogenado?', verso: 'Bactérias que vivem nas raízes fixam o nitrogênio do ar para ela, numa parceria que beneficia os dois.' },
  { tipo: 'história', frente: 'O que fizeram Haber e Bosch?', verso: 'Haber criou a síntese de amônia em 1909, e Bosch a levou para a indústria em 1913. Os adubos nitrogenados ajudam a alimentar bilhões de pessoas.' },
  { tipo: 'pegadinha', frente: 'Adubo demais é sempre bom?', verso: 'Não. O excesso escorre para rios e lagos e faz as algas explodirem, o que gasta o oxigênio da água e mata peixes (eutrofização).' },
  { tipo: 'história', frente: 'O que disse Lavoisier sobre a matéria?', verso: 'Que na natureza nada se cria e nada se perde, tudo se transforma. É a base para pensar em ciclos.' },
]

export default cartoes
