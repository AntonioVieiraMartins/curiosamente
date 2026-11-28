import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Química da cozinha
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é a reação de Maillard?', verso: 'Açúcares + aminoácidos, na superfície seca, acima de uns 140 °C: cor dourada e aroma (pão, carne, café).' },
  { tipo: 'definição', frente: 'O que é caramelização?', verso: 'A decomposição do açúcar sozinho no calor, a partir de uns 160 °C.' },
  { tipo: 'regra', frente: 'Por que a comida não doura na água?', verso: 'Com água líquida, a temperatura fica em uns 100 °C, pouco para a Maillard.' },
  { tipo: 'definição', frente: 'Fermento químico x biológico?', verso: 'Químico: bicarbonato + ácido soltam CO₂ (rápido). Biológico: leveduras fermentam o açúcar e soltam CO₂ e álcool (lento).' },
  { tipo: 'regra', frente: 'Por que o bolo "sola" se abrir o forno cedo?', verso: 'O ar frio encolhe as bolhas de gás antes de a massa firmar.' },
  { tipo: 'definição', frente: 'O que é escurecimento enzimático?', verso: 'Uma enzima reage substâncias da fruta com o oxigênio, formando pigmentos marrons.' },
  { tipo: 'regra', frente: 'Como evitar que a maçã escureça?', verso: 'Limão (ácido e vitamina C), água, frio ou um breve aquecimento que desnatura a enzima.' },
  { tipo: 'definição', frente: 'O que é uma emulsão?', verso: 'Gotinhas de um líquido espalhadas em outro que não se mistura, com ajuda de um emulsificante (lecitina na maionese).' },
  { tipo: 'regra', frente: 'O que acontece com a clara no calor?', verso: 'As proteínas desnaturam e se embolam; a clara firma perto de 62 °C.' },
  { tipo: 'definição', frente: 'O que é gelatinização?', verso: 'Os grãos de amido absorvem água e incham no calor, engrossando o líquido (mingau, molho).' },
  { tipo: 'regra', frente: 'Por que a pipoca estoura?', verso: 'A água do grão vira vapor, a pressão sobe e a casca rompe perto de 180 °C.' },
  { tipo: 'regra', frente: 'Como se conservam alimentos?', verso: 'Frio, calor, sal e açúcar (osmose), acidez, vácuo, secagem e fermentação controlada.' },
  { tipo: 'história', frente: 'Quem inventou as conservas e quando?', verso: 'Nicolas Appert, que publicou o método em 1810 e ganhou um prêmio de Napoleão.' },
  { tipo: 'história', frente: 'Quem descreveu a reação que doura os alimentos?', verso: 'Louis-Camille Maillard, em 1912.' },
]

export default cartoes
