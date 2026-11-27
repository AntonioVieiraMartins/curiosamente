import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Respiração e pulmões
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Qual a diferença entre respiração pulmonar e respiração celular?', verso: 'A pulmonar é a troca de gases entre o ar e o sangue (ventilação). A celular usa o oxigênio nas células para liberar energia.' },
  { tipo: 'regra', frente: 'Qual o caminho do ar até os alvéolos?', verso: 'Nariz, faringe, laringe, traqueia, brônquios, bronquíolos e alvéolos.' },
  { tipo: 'regra', frente: 'Para que serve o nariz na respiração?', verso: 'Filtra a poeira (pelos e muco), aquece e umedece o ar antes de ele chegar aos pulmões.' },
  { tipo: 'definição', frente: 'O que são os alvéolos?', verso: 'Saquinhos de paredes finíssimas no fim dos bronquíolos, cercados de capilares. É onde o sangue troca CO₂ por O₂.' },
  { tipo: 'regra', frente: 'Por que os pulmões têm tantos alvéolos?', verso: 'Porque a área de troca fica enorme (cerca de 70 m²), e cabe dentro do peito.' },
  { tipo: 'regra', frente: 'Como o ar entra nos pulmões?', verso: 'O diafragma se contrai e desce, as costelas sobem, o volume do peito aumenta e a pressão cai. O ar de fora, com pressão maior, entra.' },
  { tipo: 'regra', frente: 'Como o ar sai dos pulmões?', verso: 'O diafragma relaxa e sobe, o volume diminui, a pressão sobe e o ar sai. Em repouso, é um movimento passivo.' },
  { tipo: 'regra', frente: 'Qual a lei de Boyle?', verso: 'Para uma mesma quantidade de gás, quando o volume aumenta, a pressão diminui (e vice-versa).' },
  { tipo: 'regra', frente: 'Como o oxigênio passa para o sangue?', verso: 'Por difusão: vai da região de maior concentração (ar do alvéolo) para a de menor (sangue). Ali se liga à hemoglobina.' },
  { tipo: 'conta', frente: 'Quanto de O₂ e de CO₂ há no ar inspirado e no expirado?', verso: 'Inspirado: cerca de 21% de O₂ e 0,04% de CO₂. Expirado: perto de 16% de O₂ e 4% de CO₂.' },
  { tipo: 'regra', frente: 'O que controla a respiração?', verso: 'O tronco encefálico (bulbo). O principal sinal é o aumento do CO₂ no sangue, e não a falta de O₂.' },
  { tipo: 'regra', frente: 'Por que falta ar em lugares muito altos?', verso: 'O ar continua com 21% de O₂, mas a pressão total cai, e a pressão do oxigênio também. Chega menos oxigênio ao sangue.' },
  { tipo: 'pegadinha', frente: 'Respirar rápido e raso é tão bom quanto devagar e fundo?', verso: 'Não. Parte de cada respiração fica no espaço morto (traqueia e brônquios), então respirações rasas deixam chegar menos ar aos alvéolos.' },
  { tipo: 'regra', frente: 'O que o cigarro faz aos pulmões?', verso: 'Paralisa os cílios que limpam as vias, irrita e destrói os alvéolos (enfisema) e aumenta muito o risco de câncer de pulmão.' },
  { tipo: 'história', frente: 'Quem mostrou que a respiração é uma espécie de queima?', verso: 'Lavoisier, no fim do século XVIII, que ligou a respiração ao consumo de oxigênio e à produção de calor.' },
]

export default cartoes
