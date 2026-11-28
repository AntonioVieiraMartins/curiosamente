import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Polinômios
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um polinômio?', verso: 'Uma soma de termos aₖxᵏ, com expoentes naturais. Ex.: 3x⁴ − 2x + 7.' },
  { tipo: 'definição', frente: 'O que é o grau de um polinômio?', verso: 'O maior expoente de x com coeficiente diferente de zero. 3x⁴ − 2x + 7 tem grau 4.' },
  { tipo: 'regra', frente: 'O que é o valor numérico de p(a)?', verso: 'O resultado de trocar x por a e calcular.' },
  { tipo: 'definição', frente: 'O que é uma raiz de p(x)?', verso: 'Um número a tal que p(a) = 0. No gráfico, é onde a curva toca o eixo horizontal.' },
  { tipo: 'regra', frente: 'Grau da soma e do produto?', verso: 'Produto: soma dos graus. Soma: no máximo o maior dos dois graus.' },
  { tipo: 'regra', frente: 'Como se multiplicam polinômios?', verso: 'Cada termo de um multiplica cada termo do outro (distributiva); depois juntam-se os termos parecidos.' },
  { tipo: 'regra', frente: 'Como se divide polinômio por polinômio?', verso: 'Como a divisão longa de números: divide-se o termo de maior grau, multiplica-se, subtrai-se e repete. Dividendo = divisor × quociente + resto.' },
  { tipo: 'regra', frente: 'Qual o teorema do resto?', verso: 'O resto da divisão de p(x) por (x − a) é p(a).' },
  { tipo: 'regra', frente: 'Qual o teorema de D’Alembert?', verso: 'p(x) é divisível por (x − a) se e somente se p(a) = 0, isto é, se a é raiz.' },
  { tipo: 'regra', frente: 'Para que serve o dispositivo de Briot-Ruffini?', verso: 'Dividir rapidamente um polinômio por (x − a), usando só os coeficientes.' },
  { tipo: 'regra', frente: 'Qual a forma fatorada de um polinômio com raízes r₁, r₂, r₃?', verso: 'p(x) = a·(x − r₁)(x − r₂)(x − r₃), em que a é o coeficiente do termo de maior grau.' },
  { tipo: 'regra', frente: 'Relações de Girard para ax² + bx + c?', verso: 'Soma das raízes = −b ÷ a. Produto das raízes = c ÷ a.' },
  { tipo: 'regra', frente: 'Quantas raízes tem um polinômio de grau n?', verso: 'Exatamente n raízes complexas (contando repetidas). Raízes reais: no máximo n.' },
  { tipo: 'pegadinha', frente: 'Multiplicidade de uma raiz?', verso: 'Se (x − a) aparece k vezes na fatoração, a é raiz de multiplicidade k. A curva "toca" o eixo (k par) ou o "atravessa achatada" (k ímpar maior que 1).' },
  { tipo: 'história', frente: 'Existe fórmula geral para raízes de grau 5?', verso: 'Não, por radicais. Foi provado por Ruffini e Abel no início do séc. 19 e explicado por Galois.' },
  { tipo: 'história', frente: 'Quem provou que todo polinômio tem raiz complexa?', verso: 'Gauss, em 1799 (teorema fundamental da álgebra).' },
  { tipo: 'regra', frente: 'Pesquisa de raízes racionais?', verso: 'Com coeficientes inteiros, uma raiz racional p/q tem p dividindo o termo independente e q dividindo o coeficiente líder.' },
  { tipo: 'regra', frente: 'Como resolver uma equação de grau 3?', verso: 'Ache uma raiz entre as candidatas, divida por (x − raiz) com Briot-Ruffini e resolva o grau 2 que sobra.' },
  { tipo: 'regra', frente: 'Raízes complexas de polinômios com coeficientes reais?', verso: 'Vêm em pares conjugados (a + bi e a − bi). Por isso todo polinômio real de grau ímpar tem pelo menos uma raiz real.' },
  { tipo: 'conta', frente: 'Como resolver uma biquadrada, como x⁴ − 5x² + 4 = 0?', verso: 'Troque x² por y: y² − 5y + 4 = 0 dá y = 1 ou 4, então x = ±1 ou ±2.' },
]

export default cartoes
