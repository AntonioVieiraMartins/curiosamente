import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// x² + (p + q)x + p·q = (x + p)(x + q): ache dois números com soma b e produto c
const fator = (p: number) => (p === 0 ? 'x' : p > 0 ? `x + ${p}` : `x − ${-p}`)
const termo = (n: number, v: string) => (n === 0 ? '' : ` ${n > 0 ? '+' : '−'} ${Math.abs(n) === 1 && v ? '' : Math.abs(n)}${v}`)

export default function FatoracaoDeTrinomio() {
  const [p, setP] = useState(2)
  const [q, setQ] = useState(3)
  const b = p + q
  const c = p * q
  const expressao = `x²${termo(b, 'x')}${c === 0 ? '' : ` ${c > 0 ? '+' : '−'} ${Math.abs(c)}`}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Fatorando x² + bx + c</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="p" valor={p} min={-9} max={9} passo={1} aoMudar={setP} />
        <Deslizante rotulo="q" valor={q} min={-9} max={9} passo={1} aoMudar={setQ} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        ({fator(p)})({fator(q)}) = <strong>{expressao}</strong>.
        <br />O número do meio é a <strong>soma</strong> p + q = {b}, e o último é o <strong>produto</strong> p · q = {c}. Para fatorar {expressao}, procure dois números que somem {b} e multiplicam {c}: eles são {p} e {q}. A expressão vale zero quando x = {-p} ou x = {-q}.
      </p>
    </div>
  )
}
