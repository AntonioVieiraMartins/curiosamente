import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Reações químicas
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'O que é uma reação química?', verso: 'Substâncias se transformam em outras. Os átomos são os mesmos, mas as ligações mudam.' },
  { tipo: 'regra', frente: 'Quais os sinais de uma reação?', verso: 'Mudança de cor, gás sem aquecer, precipitado, calor ou luz, mudança de cheiro.' },
  { tipo: 'definição', frente: 'Coeficiente x índice?', verso: 'Coeficiente (na frente) conta moléculas; índice (embaixo) conta átomos dentro de cada molécula.' },
  { tipo: 'definição', frente: 'O que significam (s), (l), (g) e (aq)?', verso: 'Sólido, líquido, gás e dissolvido em água.' },
  { tipo: 'regra', frente: 'Lei de Lavoisier?', verso: 'Em sistema fechado, a massa dos reagentes é igual à dos produtos.' },
  { tipo: 'regra', frente: 'Lei de Proust?', verso: 'Uma substância tem sempre a mesma proporção em massa: água, 1 g de H para 8 g de O.' },
  { tipo: 'definição', frente: 'Síntese x decomposição?', verso: 'Síntese: A + B → AB. Decomposição: AB → A + B (por calor, luz ou eletricidade).' },
  { tipo: 'regra', frente: 'Quando acontece a simples troca?', verso: 'Quando o elemento que entra é mais reativo que o que sai (fila de reatividade).' },
  { tipo: 'conta', frente: 'Qual a fila de reatividade dos metais?', verso: 'K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au.' },
  { tipo: 'regra', frente: 'Quando a dupla troca acontece de verdade?', verso: 'Quando forma precipitado, gás ou água.' },
  { tipo: 'definição', frente: 'Combustão completa x incompleta?', verso: 'Completa: CO₂ e água. Incompleta: também CO (tóxico) e fuligem.' },
  { tipo: 'definição', frente: 'O que é o triângulo do fogo?', verso: 'Combustível, comburente (oxigênio) e calor. Tirando um, o fogo apaga.' },
  { tipo: 'pegadinha', frente: 'Por que a cinza pesa menos que a madeira?', verso: 'A maior parte virou gás carbônico e vapor de água, que foram para o ar.' },
  { tipo: 'história', frente: 'O que era o flogisto?', verso: 'Uma substância imaginária que escaparia ao queimar. Lavoisier mostrou que queimar é combinar com oxigênio.' },
  { tipo: 'história', frente: 'Quem ajudou Lavoisier nos experimentos e desenhos?', verso: 'Sua esposa, Marie-Anne Paulze Lavoisier.' },
]

export default cartoes
