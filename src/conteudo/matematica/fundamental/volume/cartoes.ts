import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Volume
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é volume?', verso: 'A quantidade de espaço que um sólido ocupa. Mede-se em unidades cúbicas, como cm³ e m³.' },
  { tipo: 'regra', frente: 'Como calcular o volume de um bloco retangular?', verso: 'Comprimento × largura × altura. É a área da base vezes a altura.' },
  { tipo: 'regra', frente: 'Como calcular o volume de qualquer prisma?', verso: 'Área da base × altura. Vale para base de qualquer forma.' },
  { tipo: 'regra', frente: 'Qual é o volume de um cubo de aresta a?', verso: 'a × a × a = a³.' },
  { tipo: 'regra', frente: 'Qual é o volume de um cilindro?', verso: 'Área da base vezes a altura: π · r² · h.' },
  { tipo: 'conta', frente: 'Quantos cm³ cabem em 1 m³?', verso: '1.000.000 cm³. Como 1 m = 100 cm, o cubo tem 100 · 100 · 100 cm³.' },
  { tipo: 'regra', frente: 'Quanto vale 1 litro em dm³?', verso: '1 litro = 1 dm³ = 1.000 cm³.' },
  { tipo: 'regra', frente: 'Quantos litros tem 1 m³?', verso: '1.000 litros.' },
  { tipo: 'regra', frente: 'Quanto vale 1 mL em cm³?', verso: '1 mL = 1 cm³.' },
  { tipo: 'pegadinha', frente: 'Dobrei a aresta de um cubo. O volume dobra?', verso: 'Não. Fica 8 vezes maior (2³ = 8).' },
  { tipo: 'pegadinha', frente: 'Dobrei o raio de um cilindro. O volume dobra?', verso: 'Não. Fica 4 vezes maior, porque o raio é elevado ao quadrado.' },
  { tipo: 'pegadinha', frente: 'Área e volume têm a mesma unidade?', verso: 'Não. Área usa unidades ao quadrado (cm²) e volume usa ao cubo (cm³).' },
  { tipo: 'conta', frente: 'Caixa d’água de 2 m × 1,5 m × 1 m. Quantos litros?', verso: '2 · 1,5 · 1 = 3 m³ = 3.000 litros.' },
  { tipo: 'história', frente: 'Quem criou a ideia de comparar sólidos fatia por fatia?', verso: 'Bonaventura Cavalieri, no século XVII: dois sólidos com fatias de mesma área têm o mesmo volume.' },
  { tipo: 'história', frente: 'Qual era o desejo de Arquimedes sobre o seu túmulo?', verso: 'Uma esfera dentro de um cilindro, pois ele descobriu que o volume da esfera é 2/3 do cilindro.' },
]

export default cartoes
