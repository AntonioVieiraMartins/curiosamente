import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Sistema nervoso
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um neurônio?', verso: 'A célula do sistema nervoso que recebe, conduz e passa sinais elétricos e químicos. Tem dendritos, corpo celular e axônio.' },
  { tipo: 'regra', frente: 'Quais as três partes principais de um neurônio?', verso: 'Dendritos (recebem os sinais), corpo celular (processa) e axônio (leva o sinal adiante).' },
  { tipo: 'regra', frente: 'O que é o sistema nervoso central (SNC)?', verso: 'O encéfalo e a medula espinhal. O sistema periférico é formado pelos nervos que ligam o SNC ao resto do corpo.' },
  { tipo: 'regra', frente: 'Quais os três tipos de neurônio quanto à função?', verso: 'Sensitivos (levam informação ao SNC), motores (levam ordens aos músculos) e interneurônios (conectam os outros).' },
  { tipo: 'definição', frente: 'O que é um potencial de ação?', verso: 'Um pico rápido de voltagem na membrana do neurônio: o sinal que corre pelo axônio.' },
  { tipo: 'regra', frente: 'O que significa "tudo ou nada"?', verso: 'Se o estímulo passa do limiar, o neurônio dispara com o mesmo pico. Estímulo maior só aumenta o número de picos por segundo.' },
  { tipo: 'definição', frente: 'O que é a sinapse?', verso: 'O ponto de contato entre dois neurônios, onde o sinal passa de um para o outro, em geral por substâncias químicas.' },
  { tipo: 'definição', frente: 'O que são neurotransmissores?', verso: 'Substâncias químicas liberadas na sinapse. Exemplos: acetilcolina, dopamina e serotonina.' },
  { tipo: 'regra', frente: 'Para que serve a mielina?', verso: 'Reveste o axônio como a capa de um fio e faz o impulso viajar muito mais depressa, até uns 100 m/s.' },
  { tipo: 'regra', frente: 'O que é um reflexo?', verso: 'Uma resposta rápida e automática, que passa só pela medula e não espera o cérebro (ex.: tirar a mão do fogo).' },
  { tipo: 'regra', frente: 'Para que serve o cerebelo?', verso: 'Para o equilíbrio e a coordenação dos movimentos.' },
  { tipo: 'regra', frente: 'O que o tronco encefálico controla?', verso: 'Funções automáticas como a respiração e os batimentos do coração, além do sono.' },
  { tipo: 'conta', frente: 'Quantos neurônios tem o cérebro humano?', verso: 'Cerca de 86 bilhões, segundo a contagem de Suzana Herculano-Houzel e colegas (2009).' },
  { tipo: 'história', frente: 'O que a história de Phineas Gage mostrou?', verso: 'Em 1848, uma barra de ferro atravessou a parte da frente do cérebro dele, e relatos dizem que sua personalidade mudou. Foi um dos indícios de que regiões diferentes têm funções diferentes.' },
  { tipo: 'regra', frente: 'Qual a diferença entre simpático e parassimpático?', verso: 'O simpático prepara o corpo para luta ou fuga (coração acelera). O parassimpático favorece o descanso e a digestão.' },
  { tipo: 'definição', frente: 'SNC e SNP?', verso: 'Central: encéfalo e medula espinal. Periférico: nervos (12 pares cranianos, 31 espinais) e gânglios.' },
  { tipo: 'definição', frente: 'Drogas depressoras, estimulantes e perturbadoras?', verso: 'Depressoras deixam o SN mais lento (álcool); estimulantes aceleram (cafeína, nicotina); perturbadoras alteram a percepção. Agem nas sinapses.' },
]

export default cartoes
