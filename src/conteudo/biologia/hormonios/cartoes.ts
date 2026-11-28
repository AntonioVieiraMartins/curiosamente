import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Hormônios
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um hormônio?', verso: 'Uma mensagem química que uma glândula solta no sangue e que age nas células-alvo, as que têm o receptor certo.' },
  { tipo: 'regra', frente: 'Sistema nervoso x endócrino?', verso: 'Nervoso: sinais elétricos por nervos, rápido e localizado. Endócrino: hormônios no sangue, mais lento, chega ao corpo todo e dura mais.' },
  { tipo: 'definição', frente: 'Glândula exócrina x endócrina?', verso: 'Exócrina solta por um canal (suor, saliva). Endócrina solta direto no sangue (tireoide). O pâncreas é misto.' },
  { tipo: 'regra', frente: 'Por que a hipófise é a "glândula-mestra"?', verso: 'Seus hormônios comandam outras glândulas (tireoide, suprarrenais, gônadas). Ela é comandada pelo hipotálamo.' },
  { tipo: 'regra', frente: 'O que fazem GH, ADH e ocitocina?', verso: 'GH: crescimento. ADH: rins guardam água. Ocitocina: contrai o útero no parto e faz o leite sair.' },
  { tipo: 'regra', frente: 'Para que serve o iodo?', verso: 'A tireoide usa iodo para fazer T3 e T4, que regulam o metabolismo. Falta de iodo causa bócio.' },
  { tipo: 'regra', frente: 'Insulina x glucagon?', verso: 'Insulina baixa a glicose (as células pegam e o fígado guarda). Glucagon sobe (o fígado solta glicose).' },
  { tipo: 'definição', frente: 'Diabetes tipo 1 x tipo 2?', verso: 'Tipo 1: o pâncreas quase não faz insulina (tratamento com insulina). Tipo 2: as células respondem mal à insulina (o mais comum).' },
  { tipo: 'conta', frente: 'Qual a glicemia normal em jejum?', verso: 'Entre cerca de 70 e 99 mg/dL. 126 ou mais em dois exames indica diabetes.' },
  { tipo: 'regra', frente: 'O que a adrenalina faz?', verso: 'Prepara para lutar ou fugir: coração e respiração aceleram, glicose sobe, pupilas dilatam, digestão quase para.' },
  { tipo: 'regra', frente: 'O que é o cortisol?', verso: 'Hormônio do córtex das suprarrenais ligado ao estresse prolongado: sobe a glicose e reduz inflamações.' },
  { tipo: 'regra', frente: 'O que é a melatonina?', verso: 'Hormônio da pineal que sobe no escuro e ajuda a dar sono. A luz das telas a segura baixa.' },
  { tipo: 'definição', frente: 'Retroalimentação negativa x positiva?', verso: 'Negativa: o efeito desliga a causa (quase todos os hormônios). Positiva: o efeito reforça a causa (ocitocina no parto).' },
  { tipo: 'pegadinha', frente: 'Por que anabolizantes podem diminuir os testículos?', verso: 'O hormônio de fora faz a retroalimentação negativa desligar a produção natural.' },
  { tipo: 'história', frente: 'Quem isolou a insulina e quando?', verso: 'Frederick Banting e Charles Best, em 1921, em Toronto. Em 1922, Leonard Thompson foi o primeiro paciente tratado.' },
]

export default cartoes
