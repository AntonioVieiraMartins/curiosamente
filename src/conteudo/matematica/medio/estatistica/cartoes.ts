import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Estatística
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'População e amostra?', verso: 'População é o grupo todo que se quer conhecer. Amostra é a parte dele que é de fato pesquisada.' },
  { tipo: 'definição', frente: 'Variável qualitativa e quantitativa?', verso: 'Qualitativa descreve qualidade (cor, time). Quantitativa é número (altura, idade): pode ser discreta (contagem) ou contínua (medida).' },
  { tipo: 'regra', frente: 'Como se calcula a média?', verso: 'Soma de todos os valores ÷ quantidade de valores.' },
  { tipo: 'regra', frente: 'Como se acha a mediana?', verso: 'Ordene os dados. É o valor do meio (ou a média dos dois do meio, se a quantidade for par).' },
  { tipo: 'definição', frente: 'O que é a moda?', verso: 'O valor que mais se repete. Pode haver mais de uma, ou nenhuma.' },
  { tipo: 'pegadinha', frente: 'Por que "a média engana" com salários?', verso: 'Um valor muito alto puxa a média para cima. A mediana quase não muda e retrata melhor o típico.' },
  { tipo: 'regra', frente: 'Média ponderada?', verso: 'Cada valor multiplica seu peso; soma-se e divide-se pela soma dos pesos.' },
  { tipo: 'definição', frente: 'O que é frequência relativa?', verso: 'A fração (ou %) de vezes que um valor aparece: frequência ÷ total.' },
  { tipo: 'regra', frente: 'Que gráfico usar para comparar categorias? E para partes de um todo? E para evolução no tempo?', verso: 'Barras para comparar, setores (pizza) para partes de um todo, linhas para evolução no tempo.' },
  { tipo: 'definição', frente: 'O que é um histograma?', verso: 'Barras coladas que mostram a frequência de dados numéricos agrupados em classes (intervalos).' },
  { tipo: 'pegadinha', frente: 'Como um gráfico de barras pode enganar?', verso: 'Cortando o eixo (não começando do zero) ou com escalas desiguais: uma diferença pequena parece enorme.' },
  { tipo: 'regra', frente: 'O que torna uma amostra boa?', verso: 'Ser aleatória (todo mundo com a mesma chance de entrar) e ter tamanho adequado.' },
  { tipo: 'pegadinha', frente: 'O que é viés de amostragem?', verso: 'Quando a amostra não representa a população (ex.: pesquisar só quem responde à internet). Aumentar a amostra não corrige o viés.' },
  { tipo: 'regra', frente: 'Margem de erro aproximada de uma pesquisa com n pessoas?', verso: 'Cerca de 1 ÷ √n (95% de confiança). 1.000 pessoas: cerca de 3 pontos.' },
  { tipo: 'pegadinha', frente: 'Duas pesquisas dão 42% e 39% com margem de 3 pontos. Um está à frente?', verso: 'É empate técnico: as faixas se sobrepõem. A diferença é do tamanho da margem.' },
  { tipo: 'história', frente: 'Quem usou gráficos de barras e linhas primeiro?', verso: 'William Playfair, em 1786. Florence Nightingale usou o "diagrama polar" para mostrar as mortes na Guerra da Crimeia.' },
  { tipo: 'definição', frente: 'O que são Q1, Q2 e Q3?', verso: 'Os quartis: cortam os dados ordenados em 4 partes iguais. Q1 deixa 25% abaixo, Q2 é a mediana (50%), Q3 deixa 75%.' },
  { tipo: 'definição', frente: 'O que mostra um box-plot?', verso: 'Mínimo, Q1, mediana, Q3 e máximo. A caixa (Q1 a Q3) guarda a metade do meio; hastes longas ou mediana fora do centro indicam assimetria.' },
  { tipo: 'regra', frente: 'Amplitude interquartil e valores atípicos?', verso: 'AIQ = Q3 − Q1. Valor atípico: mais de 1,5 · AIQ abaixo de Q1 ou acima de Q3.' },
]

export default cartoes
