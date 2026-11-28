import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula pH
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que o pH mede?', verso: 'A quantidade de íons H⁺. Menor que 7 é ácido, 7 é neutro, maior que 7 é básico (a 25 °C).' },
  { tipo: 'conta', frente: 'Como calcular o pH de [H⁺] = 10⁻⁴ mol/L?', verso: 'pH = −log[H⁺]: o expoente com o sinal trocado. pH = 4.' },
  { tipo: 'regra', frente: 'Quanto vale cada ponto de pH?', verso: '10 vezes. Dois pontos, 100 vezes; três pontos, 1.000 vezes.' },
  { tipo: 'conta', frente: 'Qual a [H⁺] de uma solução de pH 3?', verso: '10⁻³ mol/L = 0,001 mol/L.' },
  { tipo: 'regra', frente: 'Diluir um ácido forte 10 vezes faz o quê?', verso: 'O pH sobe 1 ponto. Mas diluindo muito, ele se aproxima de 7 e não passa.' },
  { tipo: 'regra', frente: 'O que é pOH e qual a regra do 14?', verso: 'pOH mede o OH⁻. A 25 °C, pH + pOH = 14.' },
  { tipo: 'definição', frente: 'Por que a água pura tem pH 7?', verso: 'Ela tem H⁺ e OH⁻ em quantidades iguais, 10⁻⁷ mol/L cada.' },
  { tipo: 'conta', frente: 'Qual a faixa do pH do sangue?', verso: 'Entre 7,35 e 7,45. Abaixo, acidose; acima, alcalose.' },
  { tipo: 'definição', frente: 'O que é uma solução-tampão?', verso: 'Uma mistura que resiste a mudanças de pH. No sangue: ácido carbônico e bicarbonato.' },
  { tipo: 'regra', frente: 'Quando o esmalte do dente começa a se dissolver?', verso: 'Quando o pH na superfície do dente cai abaixo de cerca de 5,5.' },
  { tipo: 'regra', frente: 'Por que a chuva normal é levemente ácida?', verso: 'O CO₂ do ar forma ácido carbônico: pH perto de 5,6.' },
  { tipo: 'regra', frente: 'O que a cor da hortênsia indica?', verso: 'Solo ácido: flores azuis (o alumínio fica disponível). Solo básico: flores rosadas.' },
  { tipo: 'conta', frente: 'A queda de 0,1 no pH do oceano significa quanto H⁺ a mais?', verso: 'Cerca de 26% a mais (10 elevado a 0,1 ≈ 1,26).' },
  { tipo: 'história', frente: 'Quem criou a escala de pH?', verso: 'Søren Sørensen, em 1909, na cervejaria Carlsberg.' },
  { tipo: 'história', frente: 'Quem inventou o pHmetro eletrônico?', verso: 'Arnold Beckman, em 1934, para produtores de cítricos.' },
]

export default cartoes
