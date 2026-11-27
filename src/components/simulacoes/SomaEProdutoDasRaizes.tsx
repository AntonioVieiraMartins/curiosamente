import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Se as raízes são r1 e r2, então x² − (r1 + r2)x + r1·r2 = 0
export default function SomaEProdutoDasRaizes() {
  const [r1, setR1] = useState(2)
  const [r2, setR2] = useState(3)
  const s = r1 + r2
  const p = r1 * r2
  const sinal = (n: number) => (n < 0 ? `− ${Math.abs(n)}` : `+ ${n}`)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Soma e produto das raízes</p>
      <Deslizante rotulo="Primeira raiz" valor={r1} min={-6} max={6} passo={1} aoMudar={setR1} />
      <Deslizante rotulo="Segunda raiz" valor={r2} min={-6} max={6} passo={1} aoMudar={setR2} />
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        <li>Soma S = {r1} + ({r2}) = <strong>{s}</strong></li>
        <li>Produto P = {r1} · ({r2}) = <strong>{p}</strong></li>
        <li>Equação: x² {sinal(-s)}x {sinal(p)} = 0, ou seja, <strong>x² − Sx + P = 0</strong></li>
        <li className="text-suave">Confira: (x − {r1})(x − ({r2})) tem exatamente essas raízes.</li>
      </ul>
    </div>
  )
}
