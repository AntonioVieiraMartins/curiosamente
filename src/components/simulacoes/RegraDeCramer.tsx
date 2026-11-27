import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Regra de Cramer 2×2: x = Dx ÷ D e y = Dy ÷ D
export default function RegraDeCramer() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(1)
  const [c, setC] = useState(8)
  const [d, setD] = useState(1)
  const [e, setE] = useState(-1)
  const [f, setF] = useState(1)
  const D = a * e - b * d
  const Dx = c * e - b * f
  const Dy = a * f - c * d
  const br = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', ',')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Regra de Cramer</p>
      <p className="mt-2 rounded-xl bg-fundo p-3 font-mono text-sm">{a}x + {b}y = {c}<br />{d}x + ({e})y = {f}</p>
      <div className="mt-3 grid grid-cols-3 gap-3">
        <Deslizante rotulo="a" valor={a} min={-5} max={5} aoMudar={setA} />
        <Deslizante rotulo="b" valor={b} min={-5} max={5} aoMudar={setB} />
        <Deslizante rotulo="c" valor={c} min={-12} max={12} aoMudar={setC} />
        <Deslizante rotulo="d" valor={d} min={-5} max={5} aoMudar={setD} />
        <Deslizante rotulo="e" valor={e} min={-5} max={5} aoMudar={setE} />
        <Deslizante rotulo="f" valor={f} min={-12} max={12} aoMudar={setF} />
      </div>
      <div className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]" aria-live="polite">
        <p>D = {a}·{e} − {b}·{d} = <strong>{D}</strong></p>
        <p>Dx (troca a coluna de x pelos termos c e f) = {c}·{e} − {b}·{f} = <strong>{Dx}</strong></p>
        <p>Dy (troca a coluna de y) = {a}·{f} − {c}·{d} = <strong>{Dy}</strong></p>
        <p className="mt-2">{D !== 0 ? <>x = Dx ÷ D = <strong>{br(Dx / D)}</strong> e y = Dy ÷ D = <strong>{br(Dy / D)}</strong>.</> : 'D = 0: a regra não funciona (sem solução única).'}</p>
      </div>
    </div>
  )
}
