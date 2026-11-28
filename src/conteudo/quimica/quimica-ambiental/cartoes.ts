import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Química e meio ambiente
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'Qual o pH da chuva limpa e o da chuva ácida?', verso: 'Chuva limpa: perto de 5,6 (por causa do CO₂). Chuva ácida: abaixo disso.' },
  { tipo: 'regra', frente: 'O que causa a chuva ácida?', verso: 'Óxidos de enxofre (SO₂, do carvão e combustíveis) e de nitrogênio (NOx, dos motores).' },
  { tipo: 'regra', frente: 'Por que a chuva ácida estraga o mármore?', verso: 'O ácido reage com o carbonato de cálcio: CaCO₃ + 2 H⁺ → Ca²⁺ + H₂O + CO₂.' },
  { tipo: 'pegadinha', frente: 'O ozônio é bom ou ruim?', verso: 'Na estratosfera, bom: filtra o UV. Perto do chão, ruim: é poluente que irrita olhos e pulmões.' },
  { tipo: 'regra', frente: 'Como os CFCs destroem o ozônio?', verso: 'O UV solta cloro dos CFCs; o cloro destrói O₃ e se regenera (catalisador), milhares de vezes.' },
  { tipo: 'história', frente: 'O que foi o Protocolo de Montreal?', verso: 'Acordo de 1987 que baniu os CFCs; todos os países aderiram e a camada está se recuperando.' },
  { tipo: 'definição', frente: 'O que é eutrofização?', verso: 'Excesso de fósforo e nitrogênio faz as algas crescerem; ao morrerem, a decomposição gasta o oxigênio e os peixes morrem.' },
  { tipo: 'regra', frente: 'Por que metais pesados são perigosos?', verso: 'São tóxicos em pequenas quantidades, não se degradam e se acumulam nas cadeias alimentares.' },
  { tipo: 'história', frente: 'O que foi a doença de Minamata?', verso: 'Intoxicação por mercúrio despejado no mar por uma fábrica japonesa, reconhecida em 1956.' },
  { tipo: 'definição', frente: 'O que é a química verde?', verso: 'Planejar a química para evitar resíduos e substâncias perigosas: 12 princípios de Anastas e Warner (1998).' },
  { tipo: 'conta', frente: 'Como calcular a economia de átomos?', verso: 'Massa do produto desejado ÷ massa dos reagentes. 80 g de 100 g = 80%.' },
  { tipo: 'conta', frente: 'Quanto subiu o CO₂ do ar?', verso: 'De cerca de 280 ppm (antes da Revolução Industrial) para mais de 420 ppm.' },
  { tipo: 'história', frente: 'Quem descobriu o perigo dos CFCs?', verso: 'Mario Molina e Sherwood Rowland, em 1974. Nobel de 1995, com Paul Crutzen.' },
  { tipo: 'história', frente: 'O que aconteceu em Cubatão?', verso: 'Nos anos 1980 era o "Vale da Morte" pela poluição; um programa de controle a partir de 1983 recuperou a cidade e a serra.' },
]

export default cartoes
