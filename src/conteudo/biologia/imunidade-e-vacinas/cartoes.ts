import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Imunidade e vacinas
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Quais são as três linhas de defesa do corpo?', verso: 'Barreiras (pele, muco, ácido do estômago), defesa inata (fagócitos, inflamação, febre) e defesa adaptativa (linfócitos e anticorpos).' },
  { tipo: 'definição', frente: 'O que é um antígeno?', verso: 'Uma molécula, geralmente na superfície de um micróbio ou toxina, que o corpo reconhece como estranha.' },
  { tipo: 'definição', frente: 'O que é um anticorpo?', verso: 'Uma proteína em forma de Y, feita pelos linfócitos B, que se encaixa num antígeno específico.' },
  { tipo: 'regra', frente: 'O que um anticorpo faz ao grudar no micróbio?', verso: 'Neutraliza (impede a entrada ou a ação da toxina), aglutina (forma bolos) e marca o micróbio para os fagócitos.' },
  { tipo: 'definição', frente: 'O que é fagocitose?', verso: 'Uma célula de defesa (neutrófilo, macrófago) engolir e digerir um invasor.' },
  { tipo: 'regra', frente: 'Quais são os quatro sinais da inflamação?', verso: 'Vermelhidão, calor, inchaço e dor.' },
  { tipo: 'regra', frente: 'O que fazem os linfócitos B, T auxiliares e T citotóxicos?', verso: 'B fabricam anticorpos; T auxiliares comandam a defesa; T citotóxicos matam células infectadas.' },
  { tipo: 'regra', frente: 'Resposta primária x secundária?', verso: 'Primária: anticorpos em 5 a 10 dias, pico baixo. Secundária: em 2 ou 3 dias, muito maior, graças à memória.' },
  { tipo: 'regra', frente: 'Imunidade ativa x passiva?', verso: 'Ativa: o corpo fabrica os anticorpos (doença, vacina), dura muito. Passiva: recebe anticorpos prontos (leite, placenta, soro), dura pouco.' },
  { tipo: 'pegadinha', frente: 'Vacina ou soro para uma picada de cobra?', verso: 'Soro: precisa de anticorpos prontos na hora. A vacina demoraria dias.' },
  { tipo: 'definição', frente: 'Quais os tipos de vacina?', verso: 'Atenuada, inativada, de subunidade, toxoide, de vetor viral e de RNA mensageiro.' },
  { tipo: 'pegadinha', frente: 'Vacina de RNA mensageiro muda o DNA?', verso: 'Não. O RNA fica fora do núcleo e é desmontado em poucos dias.' },
  { tipo: 'conta', frente: 'Que fração precisa estar imune para conter um surto?', verso: 'Cerca de 1 − 1/R0. Com R0 = 4, 75%; com R0 = 15 (sarampo), cerca de 93%.' },
  { tipo: 'regra', frente: 'O que o HIV faz à defesa?', verso: 'Destrói os linfócitos T auxiliares, os comandantes da defesa adaptativa.' },
  { tipo: 'história', frente: 'Quem criou a primeira vacina e com o quê?', verso: 'Edward Jenner, em 1796, com material da varíola das vacas.' },
  { tipo: 'pegadinha', frente: 'Vacina causa autismo?', verso: 'Não. O artigo de 1998 que dizia isso tinha dados fraudados e foi retirado em 2010.' },
]

export default cartoes
