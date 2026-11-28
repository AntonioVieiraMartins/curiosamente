import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Raízes
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é a raiz quadrada de n?', verso: 'O número positivo que, multiplicado por ele mesmo, dá n. √25 = 5, porque 5 · 5 = 25.' },
  { tipo: 'definição', frente: 'O que é um quadrado perfeito?', verso: 'Número cuja raiz quadrada é inteira: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100...' },
  { tipo: 'regra', frente: 'Qual é a ideia geométrica da raiz quadrada?', verso: 'É o lado de um quadrado cuja área é o número. √49 = 7, o lado de um quadrado de área 49.' },
  { tipo: 'regra', frente: 'Como estimar √20 sem calculadora?', verso: '16 é 4² e 25 é 5², e 20 está no meio. Então √20 está entre 4 e 5, perto de 4,5 (na verdade, 4,47).' },
  { tipo: 'pegadinha', frente: '√(9 + 16) é igual a √9 + √16?', verso: 'Não. √25 = 5, mas 3 + 4 = 7. A raiz não se distribui sobre a soma.' },
  { tipo: 'regra', frente: 'Qual a regra da raiz de um produto?', verso: '√(a · b) = √a · √b, para a e b positivos. Por exemplo, √36 = √4 · √9 = 2 · 3 = 6.' },
  { tipo: 'regra', frente: 'Como simplificar √72?', verso: 'Procure o maior quadrado perfeito que divide: 72 = 36 · 2. Então √72 = √36 · √2 = 6√2.' },
  { tipo: 'regra', frente: 'Qual a regra da raiz de um quociente?', verso: '√(a / b) = √a / √b. Por exemplo, √(9/16) = 3/4.' },
  { tipo: 'definição', frente: 'O que é a raiz cúbica?', verso: 'O número que, elevado ao cubo, dá o valor. ∛27 = 3, porque 3 · 3 · 3 = 27. É o lado de um cubo de volume 27.' },
  { tipo: 'regra', frente: 'Existe raiz quadrada de número negativo nos reais?', verso: 'Não. Nenhum número real multiplicado por ele mesmo dá negativo. Já a raiz cúbica de um negativo existe: ∛(−8) = −2.' },
  { tipo: 'conta', frente: 'Quanto vale √2, com 3 casas decimais?', verso: 'Cerca de 1,414. É um número irracional: suas casas decimais nunca terminam nem se repetem.' },
  { tipo: 'regra', frente: 'Como funciona o método dos babilônios?', verso: 'Tome um chute x e faça a média de x e n ÷ x. Repita. A cada passo a estimativa fica muito melhor.' },
  { tipo: 'história', frente: 'O que tem escrito na tábula YBC 7289?', verso: 'Um quadrado com diagonais, e a aproximação babilônica de √2, certa até a 6ª casa decimal, escrita há cerca de 3.800 a 3.600 anos.' },
  { tipo: 'história', frente: 'Quem criou o símbolo √?', verso: 'Ele aparece impresso em 1525, no livro de Christoph Rudolff. Pode ser uma deformação da letra r, de radix (raiz).' },
  { tipo: 'regra', frente: 'Quando dá para somar raízes?', verso: 'Só quando são semelhantes (mesmo índice e mesmo número dentro): 2√3 + 5√3 = 7√3. Simplifique antes: √12 + √27 = 5√3.' },
  { tipo: 'regra', frente: 'O que quer dizer a^(m/n)?', verso: 'A raiz de índice n de a, elevada a m. Ex.: 8^(2/3) = (∛8)² = 4.' },
  { tipo: 'regra', frente: 'Como racionalizar 1 ÷ √a? E 1 ÷ (√a − b)?', verso: 'Multiplique em cima e embaixo por √a: √a ÷ a. Com soma ou diferença, use o conjugado (√a + b).' },
]

export default cartoes
