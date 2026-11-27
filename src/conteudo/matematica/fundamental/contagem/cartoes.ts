import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Contagem
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'O que diz o princípio multiplicativo?', verso: 'Se uma escolha tem m jeitos e a outra tem n jeitos, as duas juntas têm m × n jeitos.' },
  { tipo: 'conta', frente: '3 camisas e 2 calças: quantas combinações?', verso: '3 × 2 = 6 combinações.' },
  { tipo: 'regra', frente: 'Para que serve a árvore de possibilidades?', verso: 'Para listar todas as escolhas, ramo por ramo, e conferir a contagem.' },
  { tipo: 'regra', frente: 'Quando a contagem é com repetição?', verso: 'Quando a mesma opção pode ser usada de novo. Cada posição tem sempre o mesmo número de opções.' },
  { tipo: 'conta', frente: 'Quantas senhas de 4 dígitos existem?', verso: '10 × 10 × 10 × 10 = 10.000.' },
  { tipo: 'regra', frente: 'Quando a contagem é sem repetição?', verso: 'Quando cada opção só pode ser usada uma vez. Cada escolha tira uma opção da próxima.' },
  { tipo: 'conta', frente: 'De quantos jeitos 4 pessoas formam uma fila?', verso: '4 × 3 × 2 × 1 = 24.' },
  { tipo: 'definição', frente: 'O que é n! (fatorial)?', verso: 'O produto de n por todos os números menores até 1. Exemplo: 5! = 5 · 4 · 3 · 2 · 1 = 120.' },
  { tipo: 'regra', frente: 'Quanto vale 0!?', verso: 'Por convenção, 0! = 1. Há um único jeito de organizar nada.' },
  { tipo: 'conta', frente: '10 corredores disputam o pódio. Quantos pódios diferentes?', verso: '10 × 9 × 8 = 720.' },
  { tipo: 'regra', frente: 'Quando somamos em vez de multiplicar?', verso: 'Quando as escolhas são excludentes: ou uma coisa ou a outra. Ex.: 3 sucos ou 2 refrigerantes = 5 bebidas.' },
  { tipo: 'pegadinha', frente: 'Ordem importa em senha e em time de futebol?', verso: 'Em senha, sim (1234 é diferente de 4321). Em um grupo para um time, não: o mesmo grupo é contado só uma vez.' },
  { tipo: 'conta', frente: 'Quantas placas Mercosul (LLL N L NN) existem?', verso: '26 · 26 · 26 · 10 · 26 · 10 · 10 = 456.976.000.' },
  { tipo: 'regra', frente: 'Como a contagem ajuda na probabilidade?', verso: 'Probabilidade = casos favoráveis ÷ casos possíveis. Contar bem os dois é o segredo.' },
  { tipo: 'história', frente: 'Quem escreveu o livro sobre a arte combinatória em 1666?', verso: 'Gottfried Leibniz, em Dissertatio de arte combinatoria.' },
]

export default cartoes
