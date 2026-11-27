import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Matrizes
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma matriz m × n?', verso: 'Uma tabela de números com m linhas e n colunas. Tem m × n elementos.' },
  { tipo: 'regra', frente: 'Como se nomeia um elemento?', verso: 'aᵢⱼ: linha i, coluna j. O primeiro índice é a linha.' },
  { tipo: 'definição', frente: 'O que é uma matriz quadrada e a identidade?', verso: 'Quadrada: mesmo número de linhas e colunas. Identidade (I): quadrada com 1 na diagonal principal e 0 no resto.' },
  { tipo: 'regra', frente: 'Quando se pode somar duas matrizes?', verso: 'Quando têm o mesmo tamanho. Soma-se posição por posição.' },
  { tipo: 'regra', frente: 'Multiplicar uma matriz por um número k?', verso: 'Multiplica-se cada elemento por k.' },
  { tipo: 'regra', frente: 'Quando existe o produto A × B?', verso: 'Quando o número de colunas de A é igual ao de linhas de B. O resultado tem linhas de A e colunas de B.' },
  { tipo: 'regra', frente: 'Como se calcula um elemento do produto?', verso: 'Elemento (i, j) = linha i de A, multiplicada termo a termo pela coluna j de B, e somada.' },
  { tipo: 'pegadinha', frente: 'A × B é igual a B × A?', verso: 'Em geral, não. O produto de matrizes não é comutativo.' },
  { tipo: 'regra', frente: 'O que faz a matriz identidade no produto?', verso: 'A × I = I × A = A: ela age como o número 1.' },
  { tipo: 'definição', frente: 'O que é a transposta?', verso: 'Troca linhas por colunas: o elemento (i, j) passa para (j, i).' },
  { tipo: 'conta', frente: 'Determinante de uma matriz 2 × 2 com linhas (a, b) e (c, d)?', verso: 'det = a·d − b·c.' },
  { tipo: 'regra', frente: 'O que o determinante 2 × 2 mede?', verso: 'A área (com sinal) do paralelogramo formado pelas colunas. Se for 0, a matriz não tem inversa.' },
  { tipo: 'regra', frente: 'Como achar a inversa de uma 2 × 2?', verso: 'Troque a e d de lugar, mude o sinal de b e c, e divida tudo pelo determinante.' },
  { tipo: 'regra', frente: 'Como calcular um determinante 3 × 3?', verso: 'Pela regra de Sarrus: some os três produtos das diagonais e subtraia os três das diagonais opostas.' },
  { tipo: 'regra', frente: 'O que uma matriz 2 × 2 faz com figuras do plano?', verso: 'Transforma cada ponto: gira, estica, inclina ou espelha. O determinante diz quanto a área muda.' },
  { tipo: 'história', frente: 'Quem criou a palavra "matriz" e a teoria?', verso: 'Sylvester usou a palavra em 1850. Cayley desenvolveu a álgebra das matrizes em 1858.' },
]

export default cartoes
