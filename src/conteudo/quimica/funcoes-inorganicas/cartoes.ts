import type { CartaoPronto } from '../../tipos'

// Baralho de revisão da cápsula Ácidos, bases e sais
const cartoes: CartaoPronto[] = [
  { tipo: 'definição', frente: 'Ácido e base segundo Arrhenius?', verso: 'Ácido solta H⁺ na água; base solta OH⁻.' },
  { tipo: 'regra', frente: 'O que acontece quando H⁺ encontra OH⁻?', verso: 'Formam água: H⁺ + OH⁻ → H₂O.' },
  { tipo: 'definição', frente: 'Ionização x dissociação?', verso: 'Ionização: a substância molecular forma íons na água (ácidos). Dissociação: a água separa íons que já existiam (bases e sais).' },
  { tipo: 'regra', frente: 'Como dar nome aos ácidos?', verso: 'Sem oxigênio: -ídrico (HCl, clorídrico). Com oxigênio: -ico (mais O) e -oso (menos O).' },
  { tipo: 'definição', frente: 'Ácido forte x fraco?', verso: 'Forte: quase todas as moléculas se ionizam (HCl). Fraco: só uma pequena parte (acético, do vinagre).' },
  { tipo: 'regra', frente: 'Como dar nome às bases?', verso: 'Hidróxido de + metal: NaOH, hidróxido de sódio.' },
  { tipo: 'regra', frente: 'O que é neutralização?', verso: 'Ácido + base → sal + água. Ex.: HCl + NaOH → NaCl + H₂O.' },
  { tipo: 'regra', frente: 'Como dar nome aos sais?', verso: '-ídrico vira -eto, -ico vira -ato, -oso vira -ito, + de + metal.' },
  { tipo: 'definição', frente: 'O que é um óxido?', verso: 'Substância de dois elementos, um deles oxigênio. Ácidos (CO₂, SO₂) formam ácido com água; básicos (CaO) formam base.' },
  { tipo: 'regra', frente: 'Cores dos indicadores?', verso: 'Tornassol azul fica vermelho no ácido. Fenolftaleína fica rosa na base. Repolho: rosa no ácido, verde na base.' },
  { tipo: 'conta', frente: 'Quantos NaOH neutralizam um H₂SO₄?', verso: 'Dois: o ácido tem 2 H⁺ e cada NaOH dá 1 OH⁻.' },
  { tipo: 'pegadinha', frente: 'Pode jogar água no ácido para diluir?', verso: 'Não. Jogue o ácido na água, devagar. Ao contrário, pode ferver e espirrar.' },
  { tipo: 'pegadinha', frente: 'Pode misturar água sanitária com ácido ou amônia?', verso: 'Nunca: formam gases tóxicos.' },
  { tipo: 'história', frente: 'Quem explicou ácidos e bases pelos íons?', verso: 'Svante Arrhenius, entre 1884 e 1887. Nobel de Química de 1903.' },
  { tipo: 'história', frente: 'Qual foi o erro de Lavoisier sobre os ácidos?', verso: 'Achar que todo ácido tinha oxigênio. Davy mostrou em 1810 que o HCl não tem.' },
]

export default cartoes
