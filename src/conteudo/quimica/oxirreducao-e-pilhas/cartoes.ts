import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Oxirredução, pilhas e baterias
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Oxidação x redução?', verso: 'Oxidação é perder elétrons (Nox sobe). Redução é ganhar elétrons (Nox desce). Sempre juntas.' },
  { tipo: 'pegadinha', frente: 'Quem é o agente redutor?', verso: 'Quem se oxida: ele entrega elétrons e provoca a redução do outro.' },
  { tipo: 'regra', frente: 'Regras básicas do Nox?', verso: 'Substância simples 0; íon simples = carga; H +1; O −2; soma 0 (ou a carga do íon).' },
  { tipo: 'conta', frente: 'Nox do S em H₂SO₄?', verso: '+2 + x − 8 = 0, x = +6.' },
  { tipo: 'definição', frente: 'Ânodo x cátodo na pilha?', verso: 'Ânodo: oxidação, polo negativo, se desgasta. Cátodo: redução, polo positivo.' },
  { tipo: 'regra', frente: 'Para que serve a ponte salina?', verso: 'Deixa os íons passarem entre as soluções e mantém tudo neutro. Os elétrons vão pelo fio.' },
  { tipo: 'conta', frente: 'Como calcular a ddp de uma pilha?', verso: 'ddp = E° do cátodo − E° do ânodo. Zinco e cobre: 0,34 − (−0,76) = 1,10 V.' },
  { tipo: 'regra', frente: 'Quem oxida numa pilha?', verso: 'O metal de menor potencial de redução (mais reativo).' },
  { tipo: 'conta', frente: 'Voltagens das baterias comuns?', verso: 'Alcalina 1,5 V; chumbo-ácido 2 V por célula (12 V no carro); íons de lítio cerca de 3,7 V.' },
  { tipo: 'definição', frente: 'O que é eletrólise?', verso: 'Uma reação não espontânea forçada por corrente elétrica. Produz alumínio, cloro e hidrogênio.' },
  { tipo: 'regra', frente: 'Como funciona o metal de sacrifício?', verso: 'Um metal mais reativo (zinco, magnésio) oxida no lugar do ferro e o protege.' },
  { tipo: 'regra', frente: 'Por que descartar pilhas em pontos de coleta?', verso: 'Têm metais que contaminam solo e água, e baterias de lítio podem pegar fogo.' },
  { tipo: 'história', frente: 'Qual foi a discussão entre Galvani e Volta?', verso: 'Galvani achava que a eletricidade vinha da rã; Volta, dos metais. Volta criou a pilha em 1800.' },
  { tipo: 'história', frente: 'Quem criou a bateria recarregável de chumbo?', verso: 'Gaston Planté, em 1859.' },
]

export default cartoes
