import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Coração e circulação
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Qual a função do sistema circulatório?', verso: 'Levar oxigênio e nutrientes a todas as células e recolher o gás carbônico e outros resíduos. O sangue também transporta hormônios e células de defesa.' },
  { tipo: 'regra', frente: 'Quantas câmaras tem o coração humano?', verso: 'Quatro: dois átrios (recebem o sangue) e dois ventrículos (o bombeiam).' },
  { tipo: 'regra', frente: 'Qual a diferença entre átrio e ventrículo?', verso: 'Átrios recebem o sangue que volta. Ventrículos têm paredes mais grossas e lançam o sangue para fora do coração.' },
  { tipo: 'regra', frente: 'O que é circulação dupla?', verso: 'O sangue passa duas vezes pelo coração em cada volta: uma pelos pulmões (pequena) e outra pelo corpo (grande).' },
  { tipo: 'regra', frente: 'Por que o ventrículo esquerdo tem a parede mais grossa?', verso: 'Porque precisa empurrar o sangue para o corpo todo, e não só para os pulmões.' },
  { tipo: 'regra', frente: 'O que as válvulas do coração fazem?', verso: 'Impedem que o sangue volte. O som do batimento é o das válvulas se fechando.' },
  { tipo: 'regra', frente: 'Qual a diferença entre artérias, veias e capilares?', verso: 'Artérias levam o sangue para longe do coração (paredes grossas). Veias o trazem de volta (com válvulas). Capilares são finíssimos e é onde ocorrem as trocas.' },
  { tipo: 'pegadinha', frente: 'Toda artéria leva sangue rico em oxigênio?', verso: 'Não. A artéria pulmonar leva sangue pobre em oxigênio aos pulmões, e as veias pulmonares trazem sangue rico de volta.' },
  { tipo: 'conta', frente: 'Quanto sangue o coração bombeia por minuto em repouso?', verso: 'Cerca de 5 litros: perto de 70 batimentos por minuto, vezes cerca de 70 mL por batimento.' },
  { tipo: 'definição', frente: 'De que é feito o sangue?', verso: 'Plasma (cerca de 55%), hemácias, leucócitos e plaquetas. As hemácias levam oxigênio, os leucócitos defendem e as plaquetas ajudam a coagular.' },
  { tipo: 'regra', frente: 'Por que o sangue anda devagar nos capilares?', verso: 'Porque a área total de todos os capilares é enorme. Com a mesma vazão, a velocidade cai, o que dá tempo para as trocas.' },
  { tipo: 'regra', frente: 'O que significam os dois números da pressão arterial?', verso: 'O primeiro (sistólica) é a pressão quando o coração aperta. O segundo (diastólica), quando relaxa. Ex.: 120 por 80.' },
  { tipo: 'regra', frente: 'Quem pode doar sangue para quem no sistema ABO?', verso: 'O doador não pode ter antígeno que o receptor não tenha. O tipo O é doador universal de hemácias, e o AB recebe de todos.' },
  { tipo: 'história', frente: 'O que William Harvey provou em 1628?', verso: 'Que o sangue circula: o coração o bombeia e ele volta. Usou até contas para mostrar que o sangue não podia ser sempre fabricado e consumido.' },
  { tipo: 'história', frente: 'Quem fez o primeiro transplante de coração humano?', verso: 'Christiaan Barnard, na Cidade do Cabo, em 1967.' },
  { tipo: 'regra', frente: 'Caminho da pequena e da grande circulação?', verso: 'Pequena: VD → artéria pulmonar → pulmões → veias pulmonares → AE. Grande: VE → aorta → corpo → veias cavas → AD.' },
  { tipo: 'definição', frente: 'Para que serve o sistema linfático?', verso: 'Recolhe o líquido que sobra entre as células (linfa), devolve ao sangue e filtra micróbios nos linfonodos.' },
]

export default cartoes
