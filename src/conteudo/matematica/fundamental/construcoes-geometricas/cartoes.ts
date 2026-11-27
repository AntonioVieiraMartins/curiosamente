import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Construções com régua e compasso
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Quais são as duas ferramentas das construções clássicas?', verso: 'Régua sem marcas (só traça retas) e compasso (só traça circunferências e arcos).' },
  { tipo: 'regra', frente: 'Como se traça a mediatriz de AB?', verso: 'Com a mesma abertura (maior que a metade de AB), faça arcos em A e em B. A reta pelos dois cruzamentos é a mediatriz.' },
  { tipo: 'regra', frente: 'O que a mediatriz faz com o segmento?', verso: 'Corta ao meio (ponto médio) e forma 90° com ele.' },
  { tipo: 'regra', frente: 'Como se traça a bissetriz de um ângulo?', verso: 'Arco no vértice marca P e Q nos lados. Arcos iguais em P e Q se cruzam em M. A reta do vértice a M é a bissetriz.' },
  { tipo: 'regra', frente: 'Por que a bissetriz funciona?', verso: 'Os triângulos OPM e OQM têm três lados iguais (LLL), então os ângulos em O são iguais.' },
  { tipo: 'conta', frente: 'Como construir um triângulo equilátero de lado AB?', verso: 'Abertura AB em A e em B: os arcos se cruzam em C, e AC = BC = AB.' },
  { tipo: 'conta', frente: 'Como construir um ângulo de 60°?', verso: 'Arco de raio R no vértice marca P. Com a mesma abertura, um arco em P corta o primeiro em Q. O ângulo POQ mede 60°.' },
  { tipo: 'conta', frente: 'Como obter 90°, 45° e 30° com compasso?', verso: '90° pela mediatriz (ou perpendicular). 45° é a bissetriz de 90°. 30° é a bissetriz de 60°.' },
  { tipo: 'regra', frente: 'Como se desenha um hexágono regular?', verso: 'Com a abertura igual ao raio, marque seis pontos em volta da circunferência e ligue-os.' },
  { tipo: 'pegadinha', frente: 'Por que o lado do hexágono regular é igual ao raio?', verso: 'Porque o centro e dois vértices vizinhos formam um triângulo equilátero (ângulo central de 60°).' },
  { tipo: 'regra', frente: 'Quando três segmentos permitem construir um triângulo?', verso: 'Quando o maior é menor que a soma dos outros dois. Senão, os arcos não se cruzam.' },
  { tipo: 'pegadinha', frente: 'A régua das construções tem números?', verso: 'Não. Ela só liga pontos. As medidas são transportadas pelo compasso.' },
  { tipo: 'história', frente: 'O que Euclides construiu na primeira proposição dos Elementos?', verso: 'Um triângulo equilátero sobre um segmento dado, com dois arcos de compasso.' },
  { tipo: 'história', frente: 'Quais são os três problemas clássicos impossíveis?', verso: 'Duplicar o cubo, trisseccionar um ângulo qualquer e quadrar o círculo. Provados impossíveis só no século XIX.' },
  { tipo: 'história', frente: 'O que Gauss construiu aos 19 anos?', verso: 'O polígono regular de 17 lados, com régua e compasso (1796). Foi uma novidade depois de 2.000 anos.' },
]

export default cartoes
