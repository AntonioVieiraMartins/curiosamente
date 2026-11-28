import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Análise combinatória
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'Qual é o princípio multiplicativo?', verso: 'Se uma escolha tem a opções e, para cada uma, outra tem b, o total é a × b. Em etapas independentes, multiplica-se.' },
  { tipo: 'regra', frente: 'Quando se soma e quando se multiplica?', verso: 'Multiplica-se quando as escolhas acontecem em etapas (e). Soma-se quando é uma coisa OU outra, sem sobrepor.' },
  { tipo: 'definição', frente: 'O que é n! (fatorial)?', verso: 'n! = n × (n−1) × … × 2 × 1. Por definição, 0! = 1.' },
  { tipo: 'conta', frente: 'De quantas formas n pessoas ficam em fila?', verso: 'n! (permutação simples). Com 5 pessoas: 5! = 120.' },
  { tipo: 'regra', frente: 'Senha de k posições com n símbolos, podendo repetir?', verso: 'nᵏ. Exemplo: 4 dígitos, 10⁴ = 10.000 senhas.' },
  { tipo: 'regra', frente: 'Fórmula do arranjo A(n, p)?', verso: 'A(n, p) = n! ÷ (n − p)!. A ordem importa: é a fila de p entre n.' },
  { tipo: 'regra', frente: 'Fórmula da combinação C(n, p)?', verso: 'C(n, p) = n! ÷ (p! × (n − p)!). A ordem não importa: é o time de p entre n.' },
  { tipo: 'pegadinha', frente: 'Como saber se é arranjo ou combinação?', verso: 'Troque a ordem dos escolhidos. Se mudar o resultado (presidente e vice), é arranjo. Se não mudar (um time), é combinação.' },
  { tipo: 'regra', frente: 'Anagramas com letras repetidas?', verso: 'n! dividido pelo fatorial de cada repetição. BANANA: 6! ÷ (3! × 2!) = 60.' },
  { tipo: 'regra', frente: 'Permutação circular de n pessoas?', verso: '(n − 1)!: fixa-se uma pessoa e as outras se arrumam em volta.' },
  { tipo: 'conta', frente: 'Quanto é C(60, 6), da Mega-Sena?', verso: '50.063.860. A chance da sena com um jogo simples é 1 em 50.063.860.' },
  { tipo: 'regra', frente: 'Propriedade de simetria das combinações?', verso: 'C(n, p) = C(n, n − p). Escolher quem entra é o mesmo que escolher quem fica de fora.' },
  { tipo: 'regra', frente: 'Como se monta o triângulo de Pascal?', verso: 'Bordas valem 1 e cada número é a soma dos dois de cima. A linha n, posição k, é C(n, k).' },
  { tipo: 'conta', frente: 'Quantos subconjuntos tem um conjunto de n elementos?', verso: '2ⁿ, que é a soma da linha n do triângulo de Pascal.' },
  { tipo: 'regra', frente: 'Dica para "pelo menos um"?', verso: 'Conte o total e tire o caso "nenhum". É mais curto do que somar todos os casos.' },
  { tipo: 'história', frente: 'Quem estudou o triângulo antes de Pascal?', verso: 'Pingala (Índia), Omar Khayyam (Pérsia) e Yang Hui (China). Pascal o descreveu em 1654.' },
  { tipo: 'regra', frente: 'Termo geral do binômio de Newton (x + y)ⁿ?', verso: 'C(n, k) · xⁿ⁻ᵏ · yᵏ, com k de 0 a n. São n + 1 termos, e os coeficientes são a linha n do triângulo de Pascal.' },
  { tipo: 'conta', frente: 'Como achar a soma dos coeficientes de um binômio desenvolvido?', verso: 'Troque a variável por 1. Ex.: (2x + 1)⁶ → 3⁶ = 729.' },
  { tipo: 'regra', frente: 'Combinação com repetição: k itens entre n tipos?', verso: 'C(n + k − 1, k): k estrelas e n − 1 barras numa fila. Ex.: 3 bolas de 5 sabores → C(7, 3) = 35.' },
  { tipo: 'conta', frente: 'Quantas soluções inteiras não negativas tem x + y + z = 6?', verso: 'Estrelas e barras: 6 estrelas e 2 barras, C(8, 2) = 28.' },
]

export default cartoes
