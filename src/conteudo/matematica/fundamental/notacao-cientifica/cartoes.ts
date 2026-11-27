import type { CartaoPronto } from '../../../tipos'

// Baralho de revisão da cápsula Notação científica
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é notação científica?', verso: 'Escrever um número como m × 10ⁿ, com m maior ou igual a 1 e menor que 10, e n inteiro.' },
  { tipo: 'regra', frente: 'Como escrever 4.500.000 em notação científica?', verso: 'A vírgula anda 6 casas para a esquerda, até ficar 4,5. Então 4.500.000 = 4,5 × 10⁶.' },
  { tipo: 'regra', frente: 'Como escrever 0,0003 em notação científica?', verso: 'A vírgula anda 4 casas para a direita, até ficar 3. Então 0,0003 = 3 × 10⁻⁴.' },
  { tipo: 'regra', frente: 'O que significa o sinal do expoente?', verso: 'Expoente positivo: número grande (maior que 10). Expoente negativo: número pequeno (entre 0 e 1).' },
  { tipo: 'pegadinha', frente: '12 × 10³ está em notação científica?', verso: 'Não: m = 12 passa de 10. O certo é 1,2 × 10⁴.' },
  { tipo: 'regra', frente: 'Como multiplicar em notação científica?', verso: 'Multiplique as partes, some os expoentes e, se preciso, ajuste. (2 × 10³)(3 × 10⁴) = 6 × 10⁷.' },
  { tipo: 'regra', frente: 'Como dividir em notação científica?', verso: 'Divida as partes e subtraia os expoentes. (8 × 10⁶) ÷ (2 × 10²) = 4 × 10⁴.' },
  { tipo: 'regra', frente: 'Como somar em notação científica?', verso: 'Primeiro deixe os dois com o mesmo expoente, depois some as partes. 3 × 10⁴ + 5 × 10³ = 3,5 × 10⁴.' },
  { tipo: 'definição', frente: 'O que é ordem de grandeza?', verso: 'A potência de 10 mais próxima do número. Duas ordens de diferença significam 100 vezes.' },
  { tipo: 'regra', frente: 'Quais são os prefixos do sistema métrico?', verso: 'Quilo 10³, mega 10⁶, giga 10⁹, tera 10¹². Mili 10⁻³, micro 10⁻⁶, nano 10⁻⁹.' },
  { tipo: 'conta', frente: 'Qual é a velocidade da luz, em notação científica?', verso: 'Cerca de 3 × 10⁸ metros por segundo (300.000 km/s).' },
  { tipo: 'conta', frente: 'Quanto tempo a luz do Sol leva até a Terra?', verso: 'Distância 1,5 × 10¹¹ m ÷ 3 × 10⁸ m/s = 500 s, cerca de 8 minutos e 20 segundos.' },
  { tipo: 'definição', frente: 'O que é um ano-luz?', verso: 'A distância que a luz percorre em um ano: cerca de 9,46 × 10¹² km. É uma medida de distância, não de tempo.' },
  { tipo: 'história', frente: 'O que fez Arquimedes em O Contador de Areia?', verso: 'Criou um sistema de números enormes para estimar quantos grãos de areia caberiam no universo. Foi uma ideia precursora das potências de 10.' },
  { tipo: 'pegadinha', frente: 'Na calculadora aparece 3E8. O que é?', verso: 'É 3 × 10⁸. O "E" de "expoente" é a notação científica das calculadoras e dos computadores.' },
]

export default cartoes
