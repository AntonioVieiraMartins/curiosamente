import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Seções cônicas
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que são seções cônicas?', verso: 'As curvas que aparecem ao cortar um cone com um plano: círculo, elipse, parábola e hipérbole.' },
  { tipo: 'regra', frente: 'Do que depende o tipo de cônica?', verso: 'Da inclinação do plano de corte em relação ao eixo e à lateral do cone.' },
  { tipo: 'definição', frente: 'Como se define um círculo?', verso: 'Pontos à mesma distância (o raio) de um centro. Equação: (x − a)² + (y − b)² = r².' },
  { tipo: 'definição', frente: 'Como se define uma elipse?', verso: 'Pontos cuja soma das distâncias a dois focos é constante (2a).' },
  { tipo: 'regra', frente: 'Equação e relação de uma elipse centrada na origem?', verso: 'x²/a² + y²/b² = 1, com a² = b² + c² (c é a distância do centro ao foco).' },
  { tipo: 'regra', frente: 'O que é a excentricidade?', verso: 'e = c ÷ a (na elipse e na hipérbole). Círculo: 0. Elipse: entre 0 e 1. Parábola: 1. Hipérbole: maior que 1.' },
  { tipo: 'definição', frente: 'Como se define uma parábola?', verso: 'Pontos à mesma distância de um foco e de uma reta, a diretriz.' },
  { tipo: 'regra', frente: 'Equação de uma parábola com foco (0, p) e diretriz y = −p?', verso: 'y = x² ÷ (4p), ou x² = 4py.' },
  { tipo: 'pegadinha', frente: 'Parábola e função quadrática: qual a relação?', verso: 'O gráfico de y = ax² é uma parábola de foco em (0, 1/(4a)).' },
  { tipo: 'definição', frente: 'Como se define uma hipérbole?', verso: 'Pontos em que a diferença das distâncias a dois focos é constante em módulo (2a).' },
  { tipo: 'regra', frente: 'Equação e relação da hipérbole x²/a² − y²/b² = 1?', verso: 'c² = a² + b². Assíntotas: y = ±(b/a)·x.' },
  { tipo: 'regra', frente: 'Propriedade de reflexão da parábola?', verso: 'Raios paralelos ao eixo refletem todos no foco. Por isso antenas e faróis têm essa forma.' },
  { tipo: 'regra', frente: 'Propriedade de reflexão da elipse?', verso: 'Um raio que sai de um foco reflete no outro foco.' },
  { tipo: 'regra', frente: 'Que órbitas têm os planetas?', verso: 'Elipses com o Sol num dos focos (1ª lei de Kepler). A maioria é quase circular.' },
  { tipo: 'história', frente: 'Quem deu os nomes elipse, parábola e hipérbole?', verso: 'Apolônio de Perga (cerca de 200 a.C.), no livro Cônicas.' },
  { tipo: 'história', frente: 'Quem primeiro estudou as cônicas?', verso: 'Menecmo, no século 4 a.C., tentando resolver o problema de duplicar o cubo.' },
]

export default cartoes
