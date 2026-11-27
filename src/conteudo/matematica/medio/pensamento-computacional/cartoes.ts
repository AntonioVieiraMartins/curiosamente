import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Pensamento computacional
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é pensamento computacional?', verso: 'Um jeito de resolver problemas que um computador (ou uma pessoa) possa executar: dividir, achar padrões, simplificar e escrever passos claros.' },
  { tipo: 'definição', frente: 'Quais são os quatro pilares?', verso: 'Decomposição, reconhecimento de padrões, abstração e algoritmos.' },
  { tipo: 'definição', frente: 'O que é decomposição?', verso: 'Quebrar um problema grande em partes menores e mais fáceis.' },
  { tipo: 'definição', frente: 'O que é abstração?', verso: 'Ignorar os detalhes que não importam e ficar só com o essencial do problema.' },
  { tipo: 'definição', frente: 'O que é um algoritmo?', verso: 'Uma sequência finita de passos, claros e sem ambiguidade, que resolve um problema.' },
  { tipo: 'regra', frente: 'Que símbolos tem um fluxograma?', verso: 'Oval: início e fim. Retângulo: ação. Losango: decisão (sim ou não). Setas: a ordem.' },
  { tipo: 'regra', frente: 'O que é uma variável?', verso: 'Uma "caixa" com nome que guarda um valor e pode mudar durante o algoritmo (x ← x + 1).' },
  { tipo: 'regra', frente: 'O que faz uma estrutura condicional?', verso: 'Escolhe o caminho: SE condição, faça isto; SENÃO, faça aquilo.' },
  { tipo: 'regra', frente: 'O que faz um laço (repetição)?', verso: 'Repete um bloco: um número fixo de vezes (PARA) ou enquanto uma condição valer (ENQUANTO).' },
  { tipo: 'pegadinha', frente: 'O que é um laço infinito?', verso: 'Um laço cuja condição nunca deixa de valer, e o algoritmo nunca termina. É um erro comum.' },
  { tipo: 'regra', frente: 'O que é depurar (debug)?', verso: 'Achar e corrigir erros (bugs) testando o algoritmo com exemplos e passo a passo.' },
  { tipo: 'conta', frente: 'Quantos palpites a busca binária precisa, no máximo, para 1 a 100?', verso: '7 (cada palpite corta o intervalo ao meio: 2⁷ = 128 ≥ 100).' },
  { tipo: 'regra', frente: 'Busca binária ou busca linear?', verso: 'A binária é muito mais rápida, mas exige a lista ordenada. A linear funciona em qualquer lista, olhando item por item.' },
  { tipo: 'conta', frente: 'Quantos movimentos mínimos tem a Torre de Hanói com n discos?', verso: '2ⁿ − 1. Com 3 discos, 7; com 5, 31; com 64, mais de 18 quintilhões.' },
  { tipo: 'regra', frente: 'Como funciona o algoritmo de Euclides para o MDC?', verso: 'Divide o maior pelo menor e troca pelo resto, repetindo até o resto ser 0. O último divisor é o MDC.' },
  { tipo: 'história', frente: 'De onde vem a palavra "algoritmo"?', verso: 'Do nome de Al-Khwarizmi, matemático persa do século 9 que escreveu sobre cálculos com passos bem definidos.' },
]

export default cartoes
