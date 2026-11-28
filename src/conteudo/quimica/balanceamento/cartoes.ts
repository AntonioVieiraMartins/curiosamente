import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Balanceamento de equações
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'Por que balancear uma equação?', verso: 'Os átomos não aparecem nem somem: o número de cada um precisa ser igual dos dois lados.' },
  { tipo: 'pegadinha', frente: 'Pode mudar o índice para balancear?', verso: 'Não. Mudar o índice muda a substância (H₂O vira H₂O₂). Só os coeficientes mudam.' },
  { tipo: 'conta', frente: 'Como contar átomos em 3 Ca(OH)₂?', verso: 'Coeficiente × índice, e o índice fora dos parênteses multiplica tudo: 3 Ca, 6 O, 6 H.' },
  { tipo: 'regra', frente: 'O que é a ordem MACHO?', verso: 'Metais, Ametais, Carbono, Hidrogênio, Oxigênio: a ordem que facilita o método das tentativas.' },
  { tipo: 'conta', frente: 'Balanceie H₂ + O₂ → H₂O.', verso: '2 H₂ + O₂ → 2 H₂O.' },
  { tipo: 'conta', frente: 'Balanceie N₂ + H₂ → NH₃.', verso: 'N₂ + 3 H₂ → 2 NH₃.' },
  { tipo: 'conta', frente: 'Balanceie CH₄ + O₂ → CO₂ + H₂O.', verso: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O.' },
  { tipo: 'conta', frente: 'Balanceie Fe + O₂ → Fe₂O₃.', verso: '4 Fe + 3 O₂ → 2 Fe₂O₃.' },
  { tipo: 'regra', frente: 'E se aparecer uma fração no coeficiente?', verso: 'Multiplique todos os coeficientes pelo número que tira a fração (ex.: 7/2 → multiplique por 2).' },
  { tipo: 'regra', frente: 'Como é o método algébrico?', verso: 'Coeficientes viram letras; cada elemento dá uma equação; escolhe-se um valor e resolve-se o sistema.' },
  { tipo: 'regra', frente: 'O que mais conferir em equações com íons?', verso: 'A carga total dos dois lados também precisa ser igual.' },
  { tipo: 'regra', frente: 'Por que usar os menores inteiros?', verso: 'É a convenção: 4, 2, 4 viram 2, 1, 2, dividindo pelo maior divisor comum.' },
  { tipo: 'história', frente: 'Quem propôs que os átomos se combinam em números inteiros?', verso: 'John Dalton, em 1808, que dava aulas com bolinhas de madeira.' },
  { tipo: 'história', frente: 'Quem criou os símbolos de letras dos elementos?', verso: 'Jöns Berzelius, em 1813.' },
]

export default cartoes
