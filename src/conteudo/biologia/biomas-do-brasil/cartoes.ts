import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Biomas do Brasil
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é um bioma?', verso: 'Grande conjunto de ecossistemas com clima, vegetação e fauna parecidos, numa mesma região do planeta.' },
  { tipo: 'regra', frente: 'Quais são os seis biomas do Brasil?', verso: 'Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal.' },
  { tipo: 'conta', frente: 'Qual a porcentagem do território de cada bioma?', verso: 'Amazônia cerca de 49%, Cerrado 24%, Mata Atlântica 13%, Caatinga 10%, Pampa 2% e Pantanal 2%.' },
  { tipo: 'regra', frente: 'O que decide o bioma de um lugar?', verso: 'Principalmente o clima (chuva e temperatura), mas também o solo, o relevo e a altitude.' },
  { tipo: 'regra', frente: 'Como é a Amazônia?', verso: 'Floresta densa e úmida, com chuva o ano todo. Tem a maior bacia hidrográfica do mundo.' },
  { tipo: 'regra', frente: 'Como é o Cerrado?', verso: 'Savana com árvores tortas e capim, raízes profundas e uma estação seca. É chamado de berço das águas.' },
  { tipo: 'regra', frente: 'Como é a Mata Atlântica?', verso: 'Floresta do litoral às serras. Sobrou pouco da original, e mais de 70% da população vive nela.' },
  { tipo: 'regra', frente: 'O que há de único na Caatinga?', verso: 'É o único bioma exclusivamente brasileiro. É semiárido, e as plantas perdem as folhas na seca.' },
  { tipo: 'regra', frente: 'Onde fica o Pampa e como ele é?', verso: 'No sul do Rio Grande do Sul. Campos de gramíneas, com geadas no inverno.' },
  { tipo: 'regra', frente: 'O que é o pulso de água do Pantanal?', verso: 'A planície enche na cheia e seca na estiagem. Esse ritmo dá o ciclo de vida de peixes, aves e jacarés.' },
  { tipo: 'por quê', frente: 'Por que a fragmentação de uma floresta é um problema?', verso: 'Divide a mata em pedaços pequenos e isolados. Bichos grandes perdem espaço, e as populações ficam pequenas e frágeis.' },
  { tipo: 'definição', frente: 'O que são ecótonos?', verso: 'Faixas de transição entre dois biomas, onde as características se misturam.' },
  { tipo: 'história', frente: 'De onde vem o nome Brasil?', verso: 'Do pau-brasil, árvore da Mata Atlântica cuja madeira dava tinta vermelha. Foi o primeiro produto explorado pelos portugueses.' },
  { tipo: 'história', frente: 'Quem foi Chico Mendes?', verso: 'Seringueiro e ativista do Acre que defendia a floresta e o modo de vida dos seringueiros. Foi assassinado em 1988.' },
  { tipo: 'pegadinha', frente: 'Cerrado e Caatinga são "vegetação feia"?', verso: 'Não. São biomas ricos em espécies e muito adaptados à seca. O fogo e a seca fazem parte da história deles.' },
]

export default cartoes
