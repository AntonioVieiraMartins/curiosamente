import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Fórmula de Bhaskara calculada passo a passo para equações com raiz exata
const eqs = [
  { a: 1, b: -5, c: 6 },
  { a: 2, b: -3, c: -2 },
  { a: 1, b: -6, c: 9 },
  { a: 1, b: 2, c: 5 },
]

const txt = (n: number) => (n < 0 ? `(${n})` : `${n}`)
const nome = (e: { a: number; b: number; c: number }) =>
  `${e.a === 1 ? '' : e.a}x² ${e.b < 0 ? '−' : '+'} ${Math.abs(e.b) === 1 ? '' : Math.abs(e.b)}x ${e.c < 0 ? '−' : '+'} ${Math.abs(e.c)} = 0`

export default function BhaskaraPasso() {
  const [i, setI] = useState(0)
  const [p, setP] = useState(1)
  const { a, b, c } = eqs[i]
  const d = b * b - 4 * a * c
  const passos: string[] = [
    `Identifique os coeficientes: a = ${a}, b = ${b}, c = ${c}.`,
    `Calcule o discriminante: Δ = b² − 4ac = ${txt(b)}² − 4 · ${a} · ${txt(c)} = ${b * b} − ${4 * a * c} = ${d}.`,
  ]
  if (d < 0) passos.push('Como Δ é negativo, não existe raiz quadrada real: a equação não tem solução real.')
  else {
    const r = Math.sqrt(d)
    passos.push(`Tire a raiz: √Δ = √${d} = ${r}.`)
    passos.push(`Aplique x = (−b ± √Δ) ÷ 2a = (${-b} ± ${r}) ÷ ${2 * a}.`)
    const x1 = (-b + r) / (2 * a)
    const x2 = (-b - r) / (2 * a)
    passos.push(d === 0 ? `Como Δ = 0, só há uma raiz: x = ${x1}.` : `As raízes são x = ${x1} e x = ${x2}.`)
  }
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Fórmula de Bhaskara passo a passo</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {eqs.map((e, k) => <button key={k} type="button" className={botao(k === i)} onClick={() => { setI(k); setP(1) }}>{nome(e)}</button>)}
      </div>
      <ol className="mt-3 space-y-2 text-[15px]">
        {passos.slice(0, p).map((t, k) => <li key={k} className="rounded-2xl border border-borda p-3"><strong>Passo {k + 1}.</strong> {t}</li>)}
      </ol>
      <div className="mt-3 flex gap-2">
        <button type="button" className={botao(false)} disabled={p === 1} onClick={() => setP(p - 1)}>Voltar</button>
        <button type="button" className={botao(true)} disabled={p >= passos.length} onClick={() => setP(p + 1)}>Próximo passo</button>
      </div>
    </div>
  )
}
