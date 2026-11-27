import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Números reais e irracionais
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um número racional?', verso: 'Todo número que pode ser escrito como fração de dois inteiros (com denominador diferente de zero).' },
  { tipo: 'definição', frente: 'O que é um número irracional?', verso: 'Um número que não pode ser escrito como fração. Seu decimal é infinito e sem repetição.' },
  { tipo: 'regra', frente: 'Como é o decimal de um racional?', verso: 'Finito (0,25) ou infinito e periódico (0,333…).' },
  { tipo: 'regra', frente: 'Como é o decimal de um irracional?', verso: 'Infinito e sem período, como 1,41421356… e 3,14159265….' },
  { tipo: 'definição', frente: 'O que são os números reais?', verso: 'A união dos racionais e dos irracionais. Eles preenchem toda a reta numérica.' },
  { tipo: 'regra', frente: 'Qual é a ordem dos conjuntos?', verso: 'Naturais ⊂ Inteiros ⊂ Racionais ⊂ Reais. Os irracionais também são reais.' },
  { tipo: 'regra', frente: '√2 é racional ou irracional?', verso: 'Irracional. Foi o primeiro irracional descoberto, na Grécia antiga.' },
  { tipo: 'regra', frente: '√9 é racional ou irracional?', verso: 'Racional, porque √9 = 3. Só raízes não exatas são irracionais.' },
  { tipo: 'conta', frente: 'Como transformar 0,333… em fração?', verso: 'x = 0,333…, então 10x − x = 3, logo 9x = 3 e x = 1/3.' },
  { tipo: 'pegadinha', frente: '0,999… é menor que 1?', verso: 'Não. 0,999… é exatamente igual a 1.' },
  { tipo: 'regra', frente: 'Entre dois números reais, quantos outros existem?', verso: 'Infinitos. Sempre dá para achar um no meio.' },
  { tipo: 'definição', frente: 'O que significa [a, b)?', verso: 'Os números de a até b, incluindo a e excluindo b.' },
  { tipo: 'pegadinha', frente: 'π é igual a 22/7?', verso: 'Não. 22/7 é só uma boa aproximação. π é irracional.' },
  { tipo: 'história', frente: 'Quem foi Hipaso?', verso: 'Pitagórico a quem se atribui a descoberta de que a diagonal do quadrado é incomensurável com o lado. A história da sua morte é lenda.' },
]

export default cartoes
