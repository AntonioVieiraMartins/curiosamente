import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// (a·x + b)(c·x + d) pelo "quadro de áreas": cada casa é um produto de dois termos
export default function MultiplicaPolinomios() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(2)
  const [c, setC] = useState(1)
  const [d, setD] = useState(3)
  const t = (v: number, s: string) => (v === 0 ? '0' : `${v}${s}`)
  const x2 = a * c
  const x1 = a * d + b * c
  const x0 = b * d
  const sg = (v: number) => (v < 0 ? `− ${-v}` : `+ ${v}`)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Multiplicar polinômios: o quadro de áreas</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="a" valor={a} min={-3} max={4} aoMudar={setA} />
        <Deslizante rotulo="b" valor={b} min={-5} max={5} aoMudar={setB} />
        <Deslizante rotulo="c" valor={c} min={-3} max={4} aoMudar={setC} />
        <Deslizante rotulo="d" valor={d} min={-5} max={5} aoMudar={setD} />
      </div>
      <div className="mt-3 flex justify-center">
        <table className="border-separate border-spacing-1 text-center text-sm">
          <thead><tr><th /><th className="rounded bg-azul-claro px-3 py-1">{t(c, 'x')}</th><th className="rounded bg-azul-claro px-3 py-1">{d}</th></tr></thead>
          <tbody>
            <tr><th className="rounded bg-azul-claro px-3 py-1">{t(a, 'x')}</th><td className="rounded bg-fundo px-3 py-2">{x2}x²</td><td className="rounded bg-fundo px-3 py-2">{a * d}x</td></tr>
            <tr><th className="rounded bg-azul-claro px-3 py-1">{b}</th><td className="rounded bg-fundo px-3 py-2">{b * c}x</td><td className="rounded bg-fundo px-3 py-2">{x0}</td></tr>
          </tbody>
        </table>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        ({t(a, 'x')} {sg(b)})({t(c, 'x')} {sg(d)}) = {x2}x² {sg(x1)}x {sg(x0)}. Cada casa é um produto de dois termos; juntam-se os termos "parecidos" (os dois do x). O grau do produto é <strong>{x2 !== 0 ? 2 : x1 !== 0 ? 1 : 0}</strong>: a soma dos graus (1 + 1) quando os coeficientes líderes não se anulam.
      </p>
    </div>
  )
}
