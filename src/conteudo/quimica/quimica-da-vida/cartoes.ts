import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Química da vida
const cartoes: CartaoPronto[] = [
  { tipo: 'conta', frente: 'Quais elementos formam quase toda a massa do corpo?', verso: 'Oxigênio (65%), carbono (18%), hidrogênio (10%) e nitrogênio (3%), depois cálcio e fósforo.' },
  { tipo: 'definição', frente: 'Quais as quatro famílias de biomoléculas?', verso: 'Carboidratos, lipídios, proteínas e ácidos nucleicos.' },
  { tipo: 'definição', frente: 'Mono, di e polissacarídeos?', verso: 'Mono: glicose, frutose. Di: sacarose, lactose, maltose. Poli: amido, glicogênio, celulose.' },
  { tipo: 'regra', frente: 'Amido x glicogênio x celulose?', verso: 'Amido: reserva das plantas. Glicogênio: reserva dos animais. Celulose: parede das células vegetais (fibra).' },
  { tipo: 'regra', frente: 'Por que a intolerância à lactose dá desconforto?', verso: 'Falta lactase; a lactose chega ao intestino grosso e as bactérias a fermentam, soltando gases.' },
  { tipo: 'definição', frente: 'Tipos de lipídios?', verso: 'Triglicerídeos (reserva), fosfolipídios (membranas), esteroides (colesterol, hormônios), ceras.' },
  { tipo: 'regra', frente: 'Saturada x insaturada?', verso: 'Saturada: cadeias retas, sólida (manteiga). Insaturada: dobras das ligações duplas, líquida (óleo).' },
  { tipo: 'definição', frente: 'O que são proteínas?', verso: 'Correntes de 20 tipos de aminoácidos, unidos por ligações peptídicas, dobradas numa forma que dá a função.' },
  { tipo: 'definição', frente: 'O que é desnaturação?', verso: 'A perda da forma da proteína (por calor, ácido, sal), que acaba com a função. A sequência continua igual.' },
  { tipo: 'regra', frente: 'Vitaminas hidrossolúveis x lipossolúveis?', verso: 'Hidrossolúveis: C e complexo B. Lipossolúveis: A, D, E e K, guardadas na gordura.' },
  { tipo: 'regra', frente: 'O que a falta de cada vitamina causa?', verso: 'C: escorbuto. D: raquitismo. A: cegueira noturna. B1: beribéri.' },
  { tipo: 'regra', frente: 'Quais os testes das biomoléculas?', verso: 'Iodo: azul com amido. Benedict: laranja com açúcar simples. Biureto: violeta com proteína. Gordura: papel translúcido.' },
  { tipo: 'história', frente: 'O que James Lind fez em 1747?', verso: 'Mostrou num experimento controlado que laranjas e limões curam o escorbuto.' },
  { tipo: 'história', frente: 'De onde vem a palavra vitamina?', verso: 'Casimir Funk, em 1912: "vital" + "amina".' },
]

export default cartoes
