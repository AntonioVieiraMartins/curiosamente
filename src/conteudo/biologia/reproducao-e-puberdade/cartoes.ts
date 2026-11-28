import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Reprodução, puberdade e saúde
const cartoes: CartaoPronto[] = [
  { tipo: 'regra', frente: 'Como começa a puberdade?', verso: 'O hipotálamo manda a hipófise estimular ovários e testículos, que passam a produzir hormônios sexuais.' },
  { tipo: 'conta', frente: 'Em que idades a puberdade costuma começar?', verso: 'Meninas: entre 8 e 13 anos. Meninos: entre 9 e 14. O estirão das meninas vem uns 2 anos antes.' },
  { tipo: 'definição', frente: 'O que é a menarca?', verso: 'A primeira menstruação, em média perto dos 12 anos.' },
  { tipo: 'regra', frente: 'O que fazem os testículos?', verso: 'Produzem espermatozoides e testosterona. Ficam na bolsa escrotal, uns 2 a 3 °C mais frios que o corpo.' },
  { tipo: 'regra', frente: 'O que fazem os ovários?', verso: 'Guardam e amadurecem os óvulos e produzem estrogênio e progesterona.' },
  { tipo: 'regra', frente: 'Onde costuma acontecer a fecundação?', verso: 'Na tuba uterina. Depois o embrião desce e se implanta no útero, por volta do 6º dia.' },
  { tipo: 'regra', frente: 'Quais as fases do ciclo menstrual?', verso: 'Menstruação, fase folicular (estrogênio), ovulação (pico de LH) e fase lútea (progesterona).' },
  { tipo: 'conta', frente: 'Quando acontece a ovulação?', verso: 'Cerca de 14 dias antes da próxima menstruação. Num ciclo de 28 dias, perto do dia 14.' },
  { tipo: 'conta', frente: 'Quanto vivem o óvulo e o espermatozoide?', verso: 'O óvulo, cerca de 24 horas. O espermatozoide, até uns 5 dias no corpo da mulher.' },
  { tipo: 'regra', frente: 'Quem define o sexo cromossômico?', verso: 'O espermatozoide: com X dá XX (menina), com Y dá XY (menino). O óvulo sempre leva X.' },
  { tipo: 'definição', frente: 'Gêmeos idênticos x fraternos?', verso: 'Idênticos: um zigoto que se divide, mesmo DNA e mesmo sexo. Fraternos: dois óvulos e dois espermatozoides.' },
  { tipo: 'definição', frente: 'Embrião x feto?', verso: 'Embrião até a 8ª semana, quando os órgãos se formam. Depois, feto, que cresce e amadurece.' },
  { tipo: 'regra', frente: 'Para que serve a placenta?', verso: 'Troca oxigênio, nutrientes, gás carbônico e restos entre mãe e feto, sem misturar os sangues.' },
  { tipo: 'pegadinha', frente: 'Pílula protege de IST?', verso: 'Não. Só a camisinha protege da gravidez e das ISTs.' },
  { tipo: 'regra', frente: 'Como prevenir as ISTs?', verso: 'Camisinha, vacinas (HPV e hepatite B), testes regulares e tratamento.' },
  { tipo: 'história', frente: 'Quem viu a fecundação pela primeira vez?', verso: 'Oscar Hertwig, em 1876, num óvulo de ouriço-do-mar.' },
]

export default cartoes
