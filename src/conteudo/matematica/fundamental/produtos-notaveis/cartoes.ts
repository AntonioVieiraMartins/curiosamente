import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Produtos notáveis e fatoração
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'Qual é o quadrado da soma?', verso: '(a + b)² = a² + 2ab + b². Tem o dobro do produto, 2ab, no meio.' },
  { tipo: 'regra', frente: 'Qual é o quadrado da diferença?', verso: '(a − b)² = a² − 2ab + b². O termo do meio é negativo, mas b² é positivo.' },
  { tipo: 'regra', frente: 'Qual é o produto da soma pela diferença?', verso: '(a + b)(a − b) = a² − b². Os termos do meio se cancelam.' },
  { tipo: 'pegadinha', frente: '(a + b)² é igual a a² + b²?', verso: 'Não. Falta o termo 2ab. Por exemplo, (3 + 4)² = 49, mas 3² + 4² = 25.' },
  { tipo: 'regra', frente: 'Como imaginar (a + b)² num desenho?', verso: 'Um quadrado de lado a + b se divide em a², b² e dois retângulos de área ab.' },
  { tipo: 'conta', frente: 'Como calcular 99² de cabeça?', verso: '(100 − 1)² = 10.000 − 200 + 1 = 9.801.' },
  { tipo: 'conta', frente: 'Como calcular 52 · 48 de cabeça?', verso: '(50 + 2)(50 − 2) = 2.500 − 4 = 2.496.' },
  { tipo: 'definição', frente: 'O que é fatorar uma expressão?', verso: 'Escrevê-la como produto de fatores. É o caminho de volta de distribuir.' },
  { tipo: 'regra', frente: 'O que é fator comum em evidência?', verso: 'Pôr em evidência o que se repete em todos os termos. 6x² + 9x = 3x(2x + 3).' },
  { tipo: 'regra', frente: 'Como fatorar x² − 49?', verso: 'É diferença de quadrados: x² − 7² = (x + 7)(x − 7).' },
  { tipo: 'regra', frente: 'Como fatorar x² + 7x + 12?', verso: 'Procure dois números com soma 7 e produto 12: 3 e 4. Então (x + 3)(x + 4).' },
  { tipo: 'regra', frente: 'Quando um trinômio é quadrado perfeito?', verso: 'Quando é a² ± 2ab + b². Por exemplo, x² + 10x + 25 = (x + 5)².' },
  { tipo: 'regra', frente: 'Como conferir uma fatoração?', verso: 'Distribua o produto e veja se volta à expressão original.' },
  { tipo: 'história', frente: 'Quem desenhou (a + b)² há mais de 2.000 anos?', verso: 'Euclides, nos Elementos (Livro II): a identidade aparece como áreas de quadrados e retângulos.' },
  { tipo: 'história', frente: 'Como Fermat usou a diferença de quadrados?', verso: 'Para fatorar números: 91 = 10² − 3² = (10 − 3)(10 + 3) = 7 · 13.' },
]

export default cartoes
