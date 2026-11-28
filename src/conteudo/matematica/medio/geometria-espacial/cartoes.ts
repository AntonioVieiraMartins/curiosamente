import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Geometria espacial
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um poliedro?', verso: 'Um sólido limitado só por faces planas (polígonos). Prismas, pirâmides e o cubo são poliedros; cilindro, cone e esfera não.' },
  { tipo: 'definição', frente: 'Faces, arestas e vértices?', verso: 'Faces: as superfícies planas. Arestas: onde duas faces se encontram. Vértices: os cantos.' },
  { tipo: 'regra', frente: 'Relação de Euler?', verso: 'V − A + F = 2, para poliedros convexos (sem buracos).' },
  { tipo: 'regra', frente: 'Quais são os cinco sólidos de Platão?', verso: 'Tetraedro, cubo (hexaedro), octaedro, dodecaedro e icosaedro: todas as faces são polígonos regulares iguais.' },
  { tipo: 'regra', frente: 'Por que só existem cinco sólidos de Platão?', verso: 'Em cada vértice, os ângulos das faces precisam somar menos que 360°. Só cinco combinações cabem.' },
  { tipo: 'regra', frente: 'Volume de um prisma ou cilindro?', verso: 'Área da base × altura.' },
  { tipo: 'regra', frente: 'Volume de uma pirâmide ou cone?', verso: 'Um terço da área da base × altura.' },
  { tipo: 'regra', frente: 'Volume e área da esfera?', verso: 'V = 4/3·π·r³ e A = 4·π·r².' },
  { tipo: 'regra', frente: 'Volume e área total do cilindro?', verso: 'V = π·r²·h. Área total = 2·π·r·(r + h).' },
  { tipo: 'regra', frente: 'Área lateral do cone?', verso: 'π·r·g, com g = √(r² + h²) a geratriz (a "inclinada" do cone).' },
  { tipo: 'regra', frente: 'Cone, esfera e cilindro de mesmo raio e altura 2r: razão dos volumes?', verso: '1 : 2 : 3 (descoberta de Arquimedes).' },
  { tipo: 'pegadinha', frente: 'Se todas as medidas de um sólido dobram, o que acontece com área e volume?', verso: 'A área vira 4 vezes e o volume vira 8 vezes (k² e k³).' },
  { tipo: 'regra', frente: 'Qual a lata de volume fixo que gasta menos metal?', verso: 'A de altura igual a 2 raios (altura = diâmetro).' },
  { tipo: 'regra', frente: 'Princípio de Cavalieri?', verso: 'Dois sólidos com a mesma altura e seções iguais em cada nível têm o mesmo volume.' },
  { tipo: 'história', frente: 'O que Arquimedes pediu para gravar no seu túmulo?', verso: 'Uma esfera dentro de um cilindro, para lembrar que a esfera tem 2/3 do volume do cilindro.' },
  { tipo: 'história', frente: 'Quem associou os cinco sólidos aos elementos da natureza?', verso: 'Platão, no Timeu (cerca de 360 a.C.): fogo, terra, ar e água, e o dodecaedro para o cosmos.' },
  { tipo: 'regra', frente: 'Diagonal de um paralelepípedo e de um cubo?', verso: 'd = √(a² + b² + c²). No cubo de aresta a: d = a√3.' },
  { tipo: 'definição', frente: 'O que é o apótema de uma pirâmide?', verso: 'A altura de uma face lateral. Sai de Pitágoras: g² = h² + m², com h a altura da pirâmide e m o apótema da base.' },
  { tipo: 'regra', frente: 'Volume de um tronco de pirâmide ou de cone?', verso: 'V = (h ÷ 3)(B + √(B·b) + b). Ou: sólido inteiro − pontinha cortada.' },
  { tipo: 'regra', frente: 'Se os comprimentos se multiplicam por k, o que acontece com área e volume?', verso: 'Área multiplica por k², volume por k³.' },
]

export default cartoes
