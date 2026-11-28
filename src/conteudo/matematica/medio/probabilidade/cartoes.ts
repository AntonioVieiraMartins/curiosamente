import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Probabilidade
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é espaço amostral?', verso: 'O conjunto de todos os resultados possíveis de um experimento. Nos dois dados, são 36.' },
  { tipo: 'regra', frente: 'Probabilidade de um evento (casos igualmente prováveis)?', verso: 'P = casos favoráveis ÷ casos possíveis. Vai de 0 (impossível) a 1 (certo).' },
  { tipo: 'regra', frente: 'Como se calcula a probabilidade do complementar?', verso: 'P(não A) = 1 − P(A). Útil em "pelo menos um".' },
  { tipo: 'regra', frente: 'Regra da união?', verso: 'P(A ou B) = P(A) + P(B) − P(A e B). Sem sobreposição, só soma.' },
  { tipo: 'definição', frente: 'O que são eventos mutuamente exclusivos?', verso: 'Eventos que não podem ocorrer juntos (P(A e B) = 0), como tirar cara e coroa no mesmo lançamento.' },
  { tipo: 'regra', frente: 'Eventos independentes: como calcular "A e B"?', verso: 'P(A e B) = P(A) × P(B). Um não influencia o outro.' },
  { tipo: 'regra', frente: 'Probabilidade condicional?', verso: 'P(A | B) = P(A e B) ÷ P(B): a chance de A sabendo que B aconteceu.' },
  { tipo: 'pegadinha', frente: 'A moeda deu 5 caras seguidas. A próxima é mais provável de dar coroa?', verso: 'Não. Os lançamentos são independentes: continua 1/2. Pensar o contrário é a falácia do apostador.' },
  { tipo: 'regra', frente: 'O que diz a lei dos grandes números?', verso: 'Com muitas repetições, a frequência observada se aproxima da probabilidade. Ela não "corrige" os desvios do passado.' },
  { tipo: 'conta', frente: 'Quantas pessoas bastam para 50% de chance de dois aniversários iguais?', verso: '23 pessoas (cerca de 50,7%). Com 57, passa de 99%.' },
  { tipo: 'regra', frente: 'O que é valor esperado?', verso: 'A média ponderada dos resultados pelas suas probabilidades. Num dado: 3,5.' },
  { tipo: 'pegadinha', frente: 'Teste de 95% de acerto deu positivo. A chance de estar doente é 95%?', verso: 'Não necessariamente. Se a doença é rara, a maioria dos positivos são alarmes falsos. É preciso usar a probabilidade condicional.' },
  { tipo: 'regra', frente: 'Sem reposição: como muda a conta?', verso: 'As probabilidades seguintes mudam, pois o total diminui. 2 bolas vermelhas de 4 em 10: 4/10 × 3/9.' },
  { tipo: 'conta', frente: 'Probabilidade de soma 7 em dois dados?', verso: '6/36 = 1/6, a soma mais provável.' },
  { tipo: 'história', frente: 'Como nasceu a teoria das probabilidades?', verso: 'Em 1654, nas cartas de Pascal e Fermat sobre um jogo de azar interrompido. Bernoulli (1713) e Laplace (1812) a desenvolveram.' },
  { tipo: 'regra', frente: 'Quanto vale a soma das probabilidades de todos os resultados possíveis?', verso: 'Exatamente 1 (100%).' },
  { tipo: 'regra', frente: 'Fórmula da distribuição binomial?', verso: 'P(k sucessos em n tentativas) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ. A média de sucessos é n · p.' },
  { tipo: 'conta', frente: 'Exatamente 3 caras em 5 lançamentos?', verso: 'C(5, 3) · (1/2)⁵ = 10/32 = 5/16 ≈ 31%.' },
  { tipo: 'definição', frente: 'O que é probabilidade geométrica?', verso: 'Quando os resultados formam uma região: P = medida favorável ÷ medida total (comprimento, área ou tempo).' },
]

export default cartoes
