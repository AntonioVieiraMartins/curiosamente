import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Fractais e pavimentações
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um fractal?', verso: 'Uma figura que mostra detalhes parecidos com o todo em qualquer escala (autossemelhança), em geral feita repetindo uma regra simples.' },
  { tipo: 'regra', frente: 'Como construir o triângulo de Sierpinski?', verso: 'Em cada triângulo, tire o triângulo do meio e repita nos três que sobram.' },
  { tipo: 'conta', frente: 'Triângulos e área do Sierpinski no nível n?', verso: 'Triângulos: 3ⁿ. Fração da área que sobra: (3/4)ⁿ, que tende a zero.' },
  { tipo: 'regra', frente: 'Como se constrói a curva de Koch?', verso: 'Divida cada segmento em 3 partes e troque a do meio por duas partes de mesmo tamanho, formando uma ponta.' },
  { tipo: 'pegadinha', frente: 'O floco de Koch tem área e perímetro finitos?', verso: 'A área é finita (8/5 da do triângulo inicial), mas o perímetro cresce ×4/3 a cada nível e não tem limite.' },
  { tipo: 'regra', frente: 'Como se calcula a dimensão de um fractal autossemelhante?', verso: 'D = log N ÷ log s, em que N é o número de cópias e s o fator de redução.' },
  { tipo: 'conta', frente: 'Dimensão do triângulo de Sierpinski e da curva de Koch?', verso: 'Sierpinski: log 3 ÷ log 2 ≈ 1,585. Koch: log 4 ÷ log 3 ≈ 1,262.' },
  { tipo: 'conta', frente: 'Dimensão de um quadrado e de um cubo, pela fórmula?', verso: 'Quadrado: 4 cópias com s = 2, D = 2. Cubo: 8 cópias com s = 2, D = 3.' },
  { tipo: 'regra', frente: 'O que é o jogo do caos?', verso: 'Ande sempre até o meio do caminho de um vértice sorteado. Surge o triângulo de Sierpinski, apesar do acaso.' },
  { tipo: 'regra', frente: 'Quando um ponto c pertence ao conjunto de Mandelbrot?', verso: 'Quando z → z² + c, partindo de 0, nunca passa de módulo 2.' },
  { tipo: 'definição', frente: 'O que é uma pavimentação (ladrilhamento)?', verso: 'Cobrir o plano com figuras sem falhas nem sobreposições.' },
  { tipo: 'regra', frente: 'Ângulo interno de um polígono regular de n lados?', verso: '180° − 360° ÷ n.' },
  { tipo: 'regra', frente: 'Quais polígonos regulares, sozinhos, pavimentam o plano?', verso: 'Só o triângulo, o quadrado e o hexágono: 360° ÷ ângulo interno precisa ser inteiro.' },
  { tipo: 'regra', frente: 'O que são pavimentações semirregulares?', verso: 'Usam dois ou mais polígonos regulares com o mesmo arranjo em cada vértice, como 4.8.8 (quadrado e dois octógonos). Há 8.' },
  { tipo: 'história', frente: 'Quem criou a palavra "fractal"?', verso: 'Benoît Mandelbrot, em 1975, do latim fractus (quebrado).' },
  { tipo: 'história', frente: 'O que é um ladrilhamento aperiódico?', verso: 'Um que cobre o plano mas nunca se repete por deslocamento, como o de Penrose (1974).' },
]

export default cartoes
