import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Plásticos e polímeros
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Monômero x polímero?', verso: 'Monômero é a peça pequena; polímero é a molécula gigante com milhares de monômeros ligados.' },
  { tipo: 'definição', frente: 'Exemplos de polímeros naturais?', verso: 'Celulose e amido (de glicose), proteínas (de aminoácidos), DNA, borracha natural.' },
  { tipo: 'regra', frente: 'Como é a polimerização por adição?', verso: 'Monômeros com ligação dupla abrem a dupla e se ligam, sem perder átomos. Ex.: eteno → polietileno.' },
  { tipo: 'regra', frente: 'Como é a polimerização por condensação?', verso: 'Cada ligação solta uma molécula pequena, geralmente água. Ex.: PET, náilon, proteínas.' },
  { tipo: 'definição', frente: 'Termoplástico x termorrígido?', verso: 'Termoplástico: cadeias soltas, amolece e é reciclável. Termorrígido: cadeias em rede, não amolece.' },
  { tipo: 'definição', frente: 'O que é a vulcanização?', verso: 'Criar pontes de enxofre entre as cadeias da borracha, que fica elástica no calor e no frio.' },
  { tipo: 'conta', frente: 'Massa de 1.000 unidades de eteno (28 g/mol)?', verso: '1.000 × 28 = 28.000 g/mol.' },
  { tipo: 'conta', frente: 'Quantas águas saem ao ligar 100 aminoácidos em fila?', verso: '99: uma por ligação.' },
  { tipo: 'regra', frente: 'Códigos de reciclagem?', verso: '1 PET, 2 PEAD, 3 PVC, 4 PEBD, 5 PP, 6 PS, 7 outros.' },
  { tipo: 'definição', frente: 'O que são microplásticos?', verso: 'Pedaços de plástico menores que 5 mm, que se espalham pelo ambiente.' },
  { tipo: 'regra', frente: 'Por que os plásticos não apodrecem?', verso: 'Quase nenhum micróbio tem enzimas para quebrar essas cadeias sintéticas.' },
  { tipo: 'definição', frente: 'O que é o plástico verde?', verso: 'Polietileno feito com eteno do etanol de cana: igual ao do petróleo e reciclável.' },
  { tipo: 'história', frente: 'Como Goodyear descobriu a vulcanização?', verso: 'Em 1839, deixou cair borracha com enxofre num fogão quente.' },
  { tipo: 'história', frente: 'Quem mostrou que polímeros são moléculas gigantes?', verso: 'Hermann Staudinger, a partir de 1920. Nobel de 1953.' },
]

export default cartoes
