import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Soluções e concentração
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Soluto x solvente?', verso: 'Soluto é o que se dissolve (sal); solvente é o que dissolve (água).' },
  { tipo: 'definição', frente: 'O que é coeficiente de solubilidade?', verso: 'A quantidade máxima de soluto que se dissolve, geralmente em g por 100 g de água, numa temperatura.' },
  { tipo: 'definição', frente: 'Insaturada, saturada e supersaturada?', verso: 'Abaixo do limite; no limite (o excesso fica no fundo); acima do limite, instável.' },
  { tipo: 'regra', frente: 'Como a temperatura muda a solubilidade?', verso: 'A maioria dos sólidos dissolve mais no quente; os gases dissolvem menos.' },
  { tipo: 'conta', frente: 'Como calcular a concentração comum?', verso: 'C = massa do soluto (g) ÷ volume da solução (L).' },
  { tipo: 'pegadinha', frente: 'Concentração é a mesma coisa que densidade?', verso: 'Não. Concentração conta só o soluto; densidade conta a massa toda da solução.' },
  { tipo: 'conta', frente: 'Quanto sal tem o soro fisiológico?', verso: '0,9%: cerca de 9 g por litro.' },
  { tipo: 'definição', frente: 'O que é 1 ppm?', verso: 'Uma parte por milhão: 1 mg por kg, ou cerca de 1 mg por litro de água.' },
  { tipo: 'conta', frente: 'Como calcular a concentração em mol/L?', verso: 'mol de soluto ÷ volume da solução em litros.' },
  { tipo: 'regra', frente: 'Qual a fórmula da diluição?', verso: 'C₁ × V₁ = C₂ × V₂. A quantidade de soluto não muda.' },
  { tipo: 'conta', frente: 'Como misturar duas soluções do mesmo soluto?', verso: 'Some as quantidades de soluto e os volumes: C = (C₁V₁ + C₂V₂) ÷ (V₁ + V₂).' },
  { tipo: 'regra', frente: 'O que são propriedades coligativas?', verso: 'Efeitos que dependem só do número de partículas dissolvidas: a água com sal ferve acima de 100 °C e congela abaixo de 0 °C.' },
  { tipo: 'regra', frente: 'Por que a reidratação oral leva açúcar?', verso: 'A glicose ajuda o intestino a absorver o sal, e a água vai junto.' },
  { tipo: 'história', frente: 'Quem usou a reidratação oral em massa em 1971?', verso: 'Dilip Mahalanabis, em campos de refugiados da guerra de Bangladesh, durante uma epidemia de cólera.' },
]

export default cartoes
