import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Energia nas reações
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Exotérmico x endotérmico?', verso: 'Exotérmico libera calor (o ambiente esquenta). Endotérmico absorve calor (o ambiente esfria).' },
  { tipo: 'definição', frente: 'O que é ΔH?', verso: 'A variação de entalpia: H dos produtos − H dos reagentes. Negativo = exotérmico; positivo = endotérmico.' },
  { tipo: 'regra', frente: 'O que acontece com o ΔH ao inverter ou multiplicar a equação?', verso: 'Inverteu, troca o sinal. Multiplicou, multiplica o ΔH pelo mesmo número.' },
  { tipo: 'regra', frente: 'Quebrar e formar ligações?', verso: 'Quebrar sempre custa energia; formar sempre libera.' },
  { tipo: 'conta', frente: 'Como estimar o ΔH com energias de ligação?', verso: 'ΔH ≈ energia para quebrar as ligações dos reagentes − energia liberada ao formar as dos produtos.' },
  { tipo: 'definição', frente: 'O que é energia de ativação?', verso: 'A energia mínima para a reação começar: o "morro" do diagrama.' },
  { tipo: 'conta', frente: 'Qual a fórmula da calorimetria?', verso: 'q = m × c × ΔT. Para a água, c = 1 cal/(g·°C) = 4,18 J/(g·°C).' },
  { tipo: 'conta', frente: 'Quantas kcal por grama têm os nutrientes?', verso: 'Carboidratos e proteínas: cerca de 4. Gorduras: cerca de 9.' },
  { tipo: 'pegadinha', frente: 'A "caloria" do rótulo é caloria mesmo?', verso: 'Não, é quilocaloria (kcal): 1.000 calorias.' },
  { tipo: 'regra', frente: 'O que diz a lei de Hess?', verso: 'O ΔH total não depende do caminho; dá para somar etapas.' },
  { tipo: 'regra', frente: 'Por que o suor refresca?', verso: 'A evaporação é endotérmica: tira calor da pele.' },
  { tipo: 'regra', frente: 'Como funcionam as bolsas quente e fria?', verso: 'Quente: dissolução exotérmica (cloreto de cálcio). Fria: dissolução endotérmica (nitrato de amônio).' },
  { tipo: 'história', frente: 'O que Lavoisier e Laplace mediram com o calorímetro de gelo?', verso: 'O calor de um porquinho-da-índia, mostrando que respirar é uma combustão lenta (1782-1783).' },
  { tipo: 'história', frente: 'Quem propôs os valores 4, 4 e 9 kcal/g?', verso: 'Wilbur Atwater, nos anos 1890.' },
]

export default cartoes
