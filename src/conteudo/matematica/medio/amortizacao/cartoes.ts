import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Sistemas de amortização
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é amortizar uma dívida?', verso: 'Pagar a dívida aos poucos, em parcelas. A parte da parcela que abate a dívida em si é a amortização.' },
  { tipo: 'regra', frente: 'De que é feita cada parcela de um financiamento?', verso: 'Parcela = juros do mês + amortização.' },
  { tipo: 'regra', frente: 'Como se calculam os juros de um mês?', verso: 'Juros = saldo devedor do início do mês × taxa. Quanto menor o saldo, menores os juros.' },
  { tipo: 'regra', frente: 'Como se calcula o novo saldo devedor?', verso: 'Saldo novo = saldo anterior − amortização (e não menos a parcela inteira).' },
  { tipo: 'definição', frente: 'O que é o SAC?', verso: 'Sistema de Amortização Constante: a amortização é a mesma todo mês (V ÷ n); a parcela começa maior e diminui.' },
  { tipo: 'regra', frente: 'No SAC, de quanto a parcela cai a cada mês?', verso: 'De V·i ÷ n, o juro sobre a amortização fixa. As parcelas formam uma PA.' },
  { tipo: 'conta', frente: 'SAC de R$ 3.000, 10% ao mês, 3 meses. Parcelas?', verso: 'Amortização 1.000. Parcelas: 1.300, 1.200 e 1.100 (total 3.600).' },
  { tipo: 'regra', frente: 'Total de juros no SAC?', verso: 'J = i·V·(n + 1) ÷ 2 (soma de uma PA de juros).' },
  { tipo: 'definição', frente: 'O que é o sistema Price (francês)?', verso: 'A parcela é fixa durante todo o prazo; no começo quase tudo é juros, e a amortização cresce com o tempo.' },
  { tipo: 'regra', frente: 'Fórmula da parcela do Price?', verso: 'P = V·i ÷ (1 − (1 + i)⁻ⁿ).' },
  { tipo: 'regra', frente: 'No Price, a amortização de um mês para o seguinte:', verso: 'Cresce, multiplicada por (1 + i). Os juros diminuem na mesma proporção, e a soma (parcela) fica igual.' },
  { tipo: 'pegadinha', frente: 'Qual sistema tem a menor parcela no começo?', verso: 'O Price. Mas o SAC termina pagando menos juros no total.' },
  { tipo: 'regra', frente: 'Por que o SAC paga menos juros que o Price (mesma taxa e prazo)?', verso: 'Porque a dívida cai mais depressa, então os juros (calculados sobre o saldo) são menores a cada mês.' },
  { tipo: 'regra', frente: 'Por que prazo maior encarece o financiamento?', verso: 'A parcela cai, mas o dinheiro fica emprestado por mais tempo, gerando juros por mais meses.' },
  { tipo: 'regra', frente: 'Para que serve amortizar um valor extra no meio do caminho?', verso: 'Reduz o saldo devedor, e os juros dos meses seguintes caem. Quanto mais cedo, maior a economia.' },
  { tipo: 'história', frente: 'Quem deu nome à Tabela Price?', verso: 'Richard Price, matemático e pensador galês do século 18, que trabalhou com juros compostos e anuidades.' },
]

export default cartoes
