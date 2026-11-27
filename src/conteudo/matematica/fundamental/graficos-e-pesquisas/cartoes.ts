import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Gráficos e pesquisas
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é população em estatística?', verso: 'O grupo inteiro que se quer estudar (todos os alunos da escola, todos os eleitores).' },
  { tipo: 'definição', frente: 'O que é amostra?', verso: 'Uma parte da população, escolhida para ser perguntada ou medida.' },
  { tipo: 'regra', frente: 'O que torna uma amostra boa?', verso: 'Ser representativa: cada pessoa tem chance de entrar e a amostra parece uma versão pequena da população.' },
  { tipo: 'regra', frente: 'O que é amostra aleatória?', verso: 'Aquela em que todos têm a mesma chance de ser sorteados.' },
  { tipo: 'regra', frente: 'O que é amostra estratificada?', verso: 'A população é dividida em grupos (estratos) e sorteia-se em cada um, na mesma proporção do grupo.' },
  { tipo: 'pegadinha', frente: 'Amostra grande sempre é boa?', verso: 'Não. Uma amostra enorme e enviesada engana mais que uma pequena e bem sorteada.' },
  { tipo: 'regra', frente: 'O que é a margem de erro?', verso: 'O quanto o resultado da amostra pode se afastar do valor real, para mais ou para menos.' },
  { tipo: 'conta', frente: 'Qual é a margem de erro aproximada de uma pesquisa com n pessoas?', verso: 'Cerca de 1 ÷ √n. Com 400 pessoas, 5 pontos; com 2.500, 2 pontos.' },
  { tipo: 'regra', frente: 'Quando usar gráfico de linha?', verso: 'Para dados ao longo do tempo.' },
  { tipo: 'regra', frente: 'Quando usar gráfico de barras?', verso: 'Para comparar categorias separadas.' },
  { tipo: 'regra', frente: 'Quando usar gráfico de pizza?', verso: 'Para partes de um todo, com poucas fatias.' },
  { tipo: 'regra', frente: 'Para que serve o histograma?', verso: 'Mostrar como dados numéricos se distribuem em faixas. As barras se tocam.' },
  { tipo: 'pegadinha', frente: 'O que há de errado em cortar o eixo de um gráfico de barras?', verso: 'A diferença parece muito maior do que é. Barras devem começar em zero.' },
  { tipo: 'pegadinha', frente: 'Por que a pergunta "você não concorda que...?" é ruim?', verso: 'Ela induz a resposta. Perguntas devem ser neutras.' },
  { tipo: 'história', frente: 'O que aconteceu com a pesquisa da Literary Digest em 1936?', verso: 'Com 2,4 milhões de respostas, errou o vencedor porque a amostra era enviesada para pessoas mais ricas.' },
]

export default cartoes
