import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Força de atrito
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é a força de atrito?', verso: 'Uma força de contato que se opõe ao deslizamento (ou à tendência de deslizar) entre duas superfícies.' },
  { tipo: 'regra', frente: 'Qual a direção do atrito?', verso: 'Paralela às superfícies, no sentido contrário ao movimento (ou à tendência de movimento).' },
  { tipo: 'regra', frente: 'Qual a diferença entre atrito estático e cinético?', verso: 'Estático: corpo parado (cresce até um máximo). Cinético: corpo deslizando (valor mais ou menos constante, em geral menor).' },
  { tipo: 'conta', frente: 'Fórmula do atrito cinético?', verso: 'f = μ · N, com μ o coeficiente de atrito e N a normal.' },
  { tipo: 'conta', frente: 'Fórmula do atrito estático máximo?', verso: 'f máx = μ estático · N.' },
  { tipo: 'regra', frente: 'O atrito estático é sempre igual a μ·N?', verso: 'Não. Ele só chega a μ·N no limite; antes disso, cancela a força aplicada.' },
  { tipo: 'regra', frente: 'O atrito depende da área de contato?', verso: 'Nos modelos da escola, não. Depende do coeficiente μ e da normal.' },
  { tipo: 'regra', frente: 'O que é o coeficiente de atrito μ?', verso: 'Um número sem unidade que mede o quanto duas superfícies "grudam". Gelo: baixo. Borracha no asfalto: alto.' },
  { tipo: 'regra', frente: 'Por que conseguimos andar?', verso: 'O pé empurra o chão para trás e o atrito do chão empurra a pessoa para a frente.' },
  { tipo: 'regra', frente: 'Em que ângulo um bloco começa a escorregar na rampa?', verso: 'Quando tan(ângulo) passa de μ.' },
  { tipo: 'conta', frente: 'Distância de frenagem (só atrito)?', verso: 'd = v² ÷ (2·μ·g). Dobrar a velocidade quadruplica a distância.' },
  { tipo: 'regra', frente: 'O que é a velocidade terminal?', verso: 'A velocidade em que a resistência do ar iguala o peso: a resultante zera e a velocidade para de crescer.' },
  { tipo: 'problema', frente: 'Bloco de 10 kg, μ = 0,3, g = 10. Qual o atrito?', verso: 'N = 100 N; f = 0,3 × 100 = 30 N.' },
  { tipo: 'regra', frente: 'Cite um uso útil e um problema do atrito.', verso: 'Útil: freios, sola do tênis. Problema: desgaste e aquecimento de peças.' },
  { tipo: 'história', frente: 'Quem estudou as leis do atrito no passado?', verso: 'Entre outros, Leonardo da Vinci, Amontons (1699) e Coulomb (século 18).' },
]

export default cartoes
