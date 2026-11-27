import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Efeito estufa e clima
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é o efeito estufa?', verso: 'Gases da atmosfera seguram parte do calor que a Terra emite e o devolvem em parte para baixo. Isso mantém o planeta mais quente do que seria sem eles.' },
  { tipo: 'conta', frente: 'Quanto o efeito estufa natural esquenta a Terra?', verso: 'Cerca de 33 °C: sem ele, a média seria perto de −18 °C, e com ele é cerca de 15 °C.' },
  { tipo: 'regra', frente: 'O efeito estufa é ruim?', verso: 'O natural é essencial para a vida. O problema é o excesso, causado pelo acúmulo de gases emitidos pelos humanos.' },
  { tipo: 'regra', frente: 'Quais são os principais gases de efeito estufa?', verso: 'Vapor de água, gás carbônico (CO₂), metano (CH₄), óxido nitroso (N₂O) e ozônio. N₂ e O₂ do ar não seguram calor.' },
  { tipo: 'regra', frente: 'Como a luz do Sol e o calor da Terra diferem?', verso: 'A luz do Sol passa fácil pela atmosfera. A Terra devolve calor em infravermelho, que os gases estufa absorvem.' },
  { tipo: 'definição', frente: 'O que é albedo?', verso: 'A fração da luz do Sol que uma superfície reflete. Gelo e nuvens têm albedo alto. A Terra reflete cerca de 30%.' },
  { tipo: 'regra', frente: 'Tempo e clima são a mesma coisa?', verso: 'Não. Tempo é o que acontece hoje e agora. Clima é o padrão médio de muitos anos (em geral 30 anos).' },
  { tipo: 'conta', frente: 'O que é CO₂ equivalente?', verso: 'Uma medida que converte cada gás em CO₂ de mesmo efeito. O metano vale cerca de 28 e o N₂O cerca de 265 vezes o CO₂, em 100 anos.' },
  { tipo: 'regra', frente: 'O que é uma realimentação?', verso: 'Um efeito que reforça o que o causou. Exemplo: o gelo derrete, a Terra reflete menos luz, esquenta mais, e mais gelo derrete.' },
  { tipo: 'por quê', frente: 'Por que o aquecimento atual é atribuído aos humanos?', verso: 'Porque o CO₂ subiu de 280 para mais de 420 ppm, vem em boa parte de combustíveis fósseis, e as mudanças naturais (Sol, vulcões) não explicam o ritmo atual.' },
  { tipo: 'conta', frente: 'Quanto a Terra já esquentou desde 1850?', verso: 'Cerca de 1,1 a 1,2 °C, segundo o IPCC e outros centros. Cada 1.000 bilhões de toneladas de CO₂ somam cerca de 0,45 °C.' },
  { tipo: 'regra', frente: 'O que decidiu o Acordo de Paris, em 2015?', verso: 'Manter o aquecimento bem abaixo de 2 °C e tentar limitá-lo a 1,5 °C, com metas de cada país.' },
  { tipo: 'história', frente: 'Quem mediu o efeito dos gases primeiro?', verso: 'Eunice Foote, em 1856, e John Tyndall, em 1859, mostraram que CO₂ e vapor de água seguram calor.' },
  { tipo: 'história', frente: 'O que previu Arrhenius em 1896?', verso: 'Que dobrar o CO₂ do ar esquentaria o planeta vários graus. Foi o primeiro cálculo desse tipo.' },
  { tipo: 'pegadinha', frente: 'Um dia frio prova que o aquecimento global não existe?', verso: 'Não. Um dia é tempo, e o aquecimento é tendência do clima ao longo de décadas.' },
]

export default cartoes
