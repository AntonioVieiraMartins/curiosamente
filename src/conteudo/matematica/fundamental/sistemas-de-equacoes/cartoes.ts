import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Sistemas de equações
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um sistema de equações?', verso: 'Duas ou mais equações que valem ao mesmo tempo, com as mesmas incógnitas.' },
  { tipo: 'definição', frente: 'O que é a solução de um sistema com x e y?', verso: 'Um par de valores (x, y) que torna as duas equações verdadeiras ao mesmo tempo.' },
  { tipo: 'regra', frente: 'Quantas soluções tem uma equação x + y = 10 sozinha?', verso: 'Infinitas: (1, 9), (2, 8), (5, 5)... Uma segunda equação é que escolhe o par.' },
  { tipo: 'regra', frente: 'Como funciona o método da substituição?', verso: 'Isole uma incógnita em uma equação e troque-a na outra. Sobra uma equação com uma incógnita só.' },
  { tipo: 'regra', frente: 'Como funciona o método da adição?', verso: 'Some (ou subtraia) as equações para uma incógnita desaparecer. Se preciso, multiplique antes.' },
  { tipo: 'conta', frente: 'Como resolver x + y = 10 e x − y = 2 por adição?', verso: 'Somando: 2x = 12, x = 6. Depois y = 10 − 6 = 4.' },
  { tipo: 'regra', frente: 'O que é o método gráfico?', verso: 'Desenhar a reta de cada equação. O ponto em que elas se cruzam é a solução.' },
  { tipo: 'regra', frente: 'Quando um sistema não tem solução?', verso: 'Quando as retas são paralelas. Exemplo: x + y = 4 e x + y = 7.' },
  { tipo: 'regra', frente: 'Quando um sistema tem infinitas soluções?', verso: 'Quando as duas equações descrevem a mesma reta. Exemplo: x + y = 4 e 2x + 2y = 8.' },
  { tipo: 'pegadinha', frente: 'O que fazer antes de dar a resposta de um sistema?', verso: 'Conferir: trocar x e y nas duas equações originais e ver se as duas ficam verdadeiras.' },
  { tipo: 'pegadinha', frente: 'Achei x. Posso parar?', verso: 'Não. Falta o y. A solução é um par (x, y).' },
  { tipo: 'conta', frente: 'Como montar um problema em sistema?', verso: 'Dê letras às duas coisas desconhecidas e traduza cada informação do texto em uma equação.' },
  { tipo: 'conta', frente: 'Dois planos: R$ 20 + R$ 3 por GB e R$ 50 + R$ 1 por GB. Quando empatam?', verso: '20 + 3g = 50 + g, então 2g = 30 e g = 15 GB. Acima disso, o segundo compensa.' },
  { tipo: 'história', frente: 'O que fala o problema das galinhas e coelhos?', verso: 'Do livro chinês Sunzi Suanjing: 35 cabeças e 94 pés. Há 23 galinhas e 12 coelhos.' },
  { tipo: 'história', frente: 'Onde aparece, na história, o método da eliminação?', verso: 'Nos Nove Capítulos da China antiga. Hoje leva o nome de Gauss, mas é bem anterior a ele.' },
]

export default cartoes
