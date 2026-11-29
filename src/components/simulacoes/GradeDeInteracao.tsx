import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Cruzamento de dois di-híbridos (AaBb x AaBb) em que os dois genes atuam na MESMA característica.
// As 16 casas são as de sempre; o que muda é a regra que transforma genótipo em fenótipo.
// a e b = quantos alelos dominantes de cada gene a casa tem (0, 1 ou 2).
type Classe = { nome: string; cor: string; teste: (a: number, b: number) => boolean }
type Tipo = { nome: string; letras: [string, string]; exemplo: string; regra: string; classes: Classe[] }

const azul = 'var(--color-azul)'
const coral = 'var(--color-coral)'
const verde = 'var(--color-verde)'
const amarelo = 'var(--color-amarelo)'
const suave = 'var(--color-suave)'

const TIPOS: Tipo[] = [
  {
    nome: 'Complementares (9 : 7)',
    letras: ['C', 'P'],
    exemplo: 'Ervilha-de-cheiro: a flor só é púrpura com os dois genes funcionando.',
    regra: 'C_P_ púrpura. Faltou qualquer um dos dois (cc ou pp): branca.',
    classes: [
      { nome: 'púrpura', cor: azul, teste: (a, b) => a > 0 && b > 0 },
      { nome: 'branca', cor: suave, teste: () => true },
    ],
  },
  {
    nome: 'Epistasia recessiva (9 : 3 : 4)',
    letras: ['B', 'E'],
    exemplo: 'Labrador: B dá pelo preto e b dá chocolate, mas ee impede o pigmento de chegar ao pelo.',
    regra: 'B_E_ preto, bbE_ chocolate, __ee amarelo (o ee esconde o gene B).',
    classes: [
      { nome: 'preto', cor: 'var(--color-texto)', teste: (a, b) => a > 0 && b > 0 },
      { nome: 'chocolate', cor: coral, teste: (a, b) => a === 0 && b > 0 },
      { nome: 'amarelo', cor: amarelo, teste: () => true },
    ],
  },
  {
    nome: 'Epistasia dominante (12 : 3 : 1)',
    letras: ['W', 'Y'],
    exemplo: 'Abóbora: o alelo W, com uma cópia só, deixa o fruto branco e esconde o outro gene.',
    regra: 'W___ branca, wwY_ amarela, wwyy verde.',
    classes: [
      { nome: 'branca', cor: suave, teste: (a) => a > 0 },
      // chega aqui só quem é ww (a branca já pegou o resto)
      { nome: 'amarela', cor: amarelo, teste: (_a, b) => b > 0 },
      { nome: 'verde', cor: verde, teste: () => true },
    ],
  },
  {
    nome: 'Dominante e recessiva (13 : 3)',
    letras: ['I', 'C'],
    exemplo: 'Galinhas: C produz cor, mas o alelo I inibe a cor. Só fica colorida quem é ii e tem C.',
    regra: 'iiC_ colorida. Todo o resto (I___ ou iicc): branca.',
    classes: [
      { nome: 'colorida', cor: coral, teste: (a, b) => a === 0 && b > 0 },
      { nome: 'branca', cor: suave, teste: () => true },
    ],
  },
  {
    nome: 'Genes duplicados (15 : 1)',
    letras: ['A', 'B'],
    exemplo: 'Bolsa-de-pastor: qualquer alelo dominante, de qualquer um dos dois genes, deixa o fruto triangular.',
    regra: 'Pelo menos um dominante: triangular. Só aabb: oval.',
    classes: [
      { nome: 'triangular', cor: verde, teste: (a, b) => a + b > 0 },
      { nome: 'oval', cor: amarelo, teste: () => true },
    ],
  },
]

// gametas de AaBb, na ordem de sempre: AB, Ab, aB, ab (1 = dominante)
const GAMETAS: [number, number][] = [[1, 1], [1, 0], [0, 1], [0, 0]]
const claro = (c: string) => c === amarelo || c === suave

export default function GradeDeInteracao() {
  const [t, setT] = useState(1)
  const tipo = TIPOS[t]
  const [L1, L2] = tipo.letras
  const g = ([a, b]: [number, number]) => `${a ? L1 : L1.toLowerCase()}${b ? L2 : L2.toLowerCase()}`
  const classeDe = (a: number, b: number) => tipo.classes.findIndex((c) => c.teste(a, b))
  const contagem = tipo.classes.map(() => 0)
  GAMETAS.forEach((x) => GAMETAS.forEach((y) => contagem[classeDe(x[0] + y[0], x[1] + y[1])]++))

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Dois genes, uma característica</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Tipo de interação">
        {TIPOS.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setT(k)} aria-pressed={t === k} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${t === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <p className="mt-3 text-[15px]">{tipo.exemplo}</p>
      <p className="mt-1 text-sm text-suave">{tipo.regra}</p>
      <div className="mt-3 grid grid-cols-5 gap-1 text-center text-[13px]" role="table" aria-label={`Quadro de Punnett de ${L1}${L1.toLowerCase()}${L2}${L2.toLowerCase()} vezes ele mesmo`}>
        <div />
        {GAMETAS.map((y) => <div key={g(y)} className="py-1 font-semibold">{g(y)}</div>)}
        {GAMETAS.map((x) => (
          <div key={g(x)} className="contents">
            <div className="flex items-center justify-center font-semibold">{g(x)}</div>
            {GAMETAS.map((y) => {
              const c = tipo.classes[classeDe(x[0] + y[0], x[1] + y[1])].cor
              const gen = `${L1.repeat(x[0] + y[0])}${L1.toLowerCase().repeat(2 - x[0] - y[0])}${L2.repeat(x[1] + y[1])}${L2.toLowerCase().repeat(2 - x[1] - y[1])}`
              return <div key={g(y)} className={`rounded-lg py-2 font-semibold ${claro(c) ? 'text-texto' : 'text-white'}`} style={{ background: c }}>{gen}</div>
            })}
          </div>
        ))}
      </div>
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        {tipo.classes.map((c, k) => (
          <li key={c.nome} className="flex items-center gap-2">
            <span className="inline-block h-4 w-4 shrink-0 rounded" style={{ background: c.cor }} />
            <span><strong>{contagem[k]}</strong> de 16 · {c.nome}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
