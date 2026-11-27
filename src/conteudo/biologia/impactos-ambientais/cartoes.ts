import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Impactos ambientais e sustentabilidade
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um impacto ambiental?', verso: 'Qualquer mudança no ambiente causada por uma atividade humana, boa ou ruim. Em geral o termo é usado para os efeitos negativos.' },
  { tipo: 'definição', frente: 'O que é desenvolvimento sustentável?', verso: 'Atender às necessidades de hoje sem comprometer a capacidade das gerações futuras de atender às suas (Relatório Brundtland, 1987).' },
  { tipo: 'regra', frente: 'Quais são os três pilares da sustentabilidade?', verso: 'Ambiental, social e econômico. Os três precisam andar juntos.' },
  { tipo: 'regra', frente: 'Quais são os 5 Rs?', verso: 'Repensar, recusar, reduzir, reutilizar e reciclar. Os primeiros evitam o lixo, e o último trata o que sobrou.' },
  { tipo: 'regra', frente: 'Qual a ordem de prioridade dos Rs?', verso: 'Primeiro evitar lixo (repensar, recusar, reduzir), depois reaproveitar (reutilizar) e só depois reciclar.' },
  { tipo: 'definição', frente: 'O que é compostagem?', verso: 'Transformar restos de comida e folhas em adubo, com a ajuda de microrganismos. Evita metano no aterro.' },
  { tipo: 'definição', frente: 'O que é logística reversa?', verso: 'Obrigação de fabricantes e vendedores de receberem de volta certos produtos usados (pilhas, pneus, eletrônicos) para destiná-los corretamente.' },
  { tipo: 'regra', frente: 'Que problemas o esgoto sem tratamento causa?', verso: 'Contamina a água, espalha doenças e leva nutrientes que provocam eutrofização: algas demais e peixes sem oxigênio.' },
  { tipo: 'regra', frente: 'O que é chuva ácida?', verso: 'Chuva com gases de enxofre e nitrogênio dissolvidos, vindos de queimas. Corrói monumentos e prejudica rios e matas.' },
  { tipo: 'história', frente: 'O que aconteceu com a camada de ozônio?', verso: 'Os CFCs a danificaram. O Protocolo de Montreal (1987) os baniu, e a camada vem se recuperando. É um bom exemplo de cooperação mundial.' },
  { tipo: 'conta', frente: 'Quanta energia se economiza reciclando alumínio?', verso: 'Em torno de 95% da energia que seria gasta para fazer alumínio novo a partir do minério.' },
  { tipo: 'regra', frente: 'Qual fonte de eletricidade emite menos CO₂ por kWh?', verso: 'Eólica, nuclear, hidrelétrica e solar emitem pouco. Carvão e gás emitem muito mais.' },
  { tipo: 'definição', frente: 'O que é pegada ecológica?', verso: 'A área de terra e mar necessária para produzir o que uma pessoa ou cidade consome e absorver o que gera de lixo e gás carbônico.' },
  { tipo: 'história', frente: 'O que são os ODS?', verso: '17 Objetivos de Desenvolvimento Sustentável da ONU, da Agenda 2030, criados em 2015 e que incluem água limpa, energia limpa e ação contra a mudança do clima.' },
  { tipo: 'pegadinha', frente: 'Reciclar basta para resolver o lixo?', verso: 'Não. Reciclar gasta energia e nem tudo é reciclável. O melhor é produzir menos lixo antes.' },
]

export default cartoes
