import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Digestão
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é digestão?', verso: 'Quebrar os alimentos em pedaços pequenos o bastante para atravessar a parede do intestino e chegar ao sangue.' },
  { tipo: 'regra', frente: 'Qual a diferença entre digestão mecânica e química?', verso: 'Mecânica: triturar e amassar (dentes, movimentos do estômago). Química: enzimas que cortam as moléculas.' },
  { tipo: 'definição', frente: 'O que é uma enzima digestiva?', verso: 'Uma proteína que acelera a quebra de um tipo de nutriente. Cada uma tem um pH em que trabalha melhor.' },
  { tipo: 'regra', frente: 'Onde começa a digestão do amido?', verso: 'Na boca, pela amilase da saliva. Termina no intestino delgado.' },
  { tipo: 'regra', frente: 'Onde começa a digestão das proteínas?', verso: 'No estômago, com o ácido e a pepsina. Termina no intestino delgado.' },
  { tipo: 'regra', frente: 'Para que serve a bile?', verso: 'Feita no fígado e guardada na vesícula, ela separa a gordura em gotinhas, para a lipase agir melhor. Não é uma enzima.' },
  { tipo: 'regra', frente: 'O que o pâncreas libera no intestino?', verso: 'Enzimas (amilase, lipase, proteases) e bicarbonato, que neutraliza o ácido do estômago.' },
  { tipo: 'conta', frente: 'Qual o pH do suco gástrico?', verso: 'Por volta de 1,5 a 3,5, bem ácido. Isso ajuda a matar micróbios e ativa a pepsina.' },
  { tipo: 'regra', frente: 'Por que o estômago não se digere?', verso: 'Uma camada de muco o protege do ácido, e as células dessa camada se renovam o tempo todo.' },
  { tipo: 'definição', frente: 'O que é peristaltismo?', verso: 'Ondas de contração dos músculos do tubo digestório, que empurram o alimento para a frente.' },
  { tipo: 'regra', frente: 'Onde ocorre a maior parte da absorção de nutrientes?', verso: 'No intestino delgado, que tem pregas, vilosidades e microvilosidades para aumentar a área.' },
  { tipo: 'regra', frente: 'O que o intestino grosso faz?', verso: 'Absorve água e sais, abriga bactérias úteis e forma as fezes.' },
  { tipo: 'história', frente: 'O que William Beaumont descobriu?', verso: 'Em 1822, tratou um homem com um buraco no estômago e observou a digestão ao vivo. Publicou seus experimentos em 1833.' },
  { tipo: 'história', frente: 'O que Marshall e Warren descobriram?', verso: 'Que a bactéria Helicobacter pylori causa muitas úlceras do estômago (anos 1980, Nobel em 2005).' },
  { tipo: 'pegadinha', frente: 'O intestino grosso é o que mais absorve nutrientes?', verso: 'Não. É o delgado, que é mais fino e muito mais comprido em área. O grosso é mais largo e cuida da água.' },
]

export default cartoes
