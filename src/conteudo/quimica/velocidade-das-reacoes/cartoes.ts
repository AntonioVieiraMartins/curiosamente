import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Velocidade e catalisadores
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é a velocidade de uma reação?', verso: 'Quanto reagente some ou produto aparece por unidade de tempo. Média = variação ÷ intervalo.' },
  { tipo: 'regra', frente: 'Quando um choque é eficaz?', verso: 'Quando tem energia igual ou maior que a de ativação e acontece na orientação certa.' },
  { tipo: 'regra', frente: 'Por que a temperatura acelera tanto?', verso: 'Aumenta muito a fração de choques com energia acima da ativação. Regra aproximada: +10 °C, cerca do dobro.' },
  { tipo: 'regra', frente: 'Como a concentração influi?', verso: 'Mais partículas no mesmo espaço, mais choques. Nos gases, mais pressão faz o mesmo.' },
  { tipo: 'regra', frente: 'Por que pedaços menores reagem mais rápido?', verso: 'Maior superfície de contato: mais partículas expostas aos choques.' },
  { tipo: 'definição', frente: 'O que é um catalisador?', verso: 'Uma substância que acelera a reação abaixando a energia de ativação e sai inteira no final.' },
  { tipo: 'pegadinha', frente: 'O catalisador muda o ΔH ou a quantidade de produto?', verso: 'Não. Só faz a reação chegar lá mais depressa.' },
  { tipo: 'definição', frente: 'O que são enzimas?', verso: 'Catalisadores biológicos, quase sempre proteínas. Funcionam melhor numa temperatura e num pH próprios.' },
  { tipo: 'regra', frente: 'O que faz o catalisador do carro?', verso: 'Transforma CO, hidrocarbonetos e óxidos de nitrogênio em CO₂, água e N₂.' },
  { tipo: 'definição', frente: 'O que é um inibidor?', verso: 'Uma substância ou condição que retarda a reação: conservantes, antioxidantes, vácuo, pintura.' },
  { tipo: 'conta', frente: 'Velocidade média: de 0,8 a 0,5 mol/L em 10 min?', verso: '0,3 ÷ 10 = 0,03 mol/L por minuto.' },
  { tipo: 'regra', frente: 'Por que a água oxigenada espuma no machucado?', verso: 'A enzima catalase a decompõe rapidamente em água e oxigênio.' },
  { tipo: 'história', frente: 'Quem mediu a primeira velocidade de reação?', verso: 'Ludwig Wilhelmy, em 1850, acompanhando a quebra do açúcar em meio ácido.' },
  { tipo: 'história', frente: 'Quem explicou a energia de ativação?', verso: 'Svante Arrhenius, em 1889.' },
]

export default cartoes
