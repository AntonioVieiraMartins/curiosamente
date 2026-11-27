import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Fator comum em evidência: Ax² + Bx = (mdc de A e B) · x · (A/mdc · x + B/mdc)
const mdc = (a: number, b: number): number => (b === 0 ? a : mdc(b, a % b))

export default function EvidenciaDeFator() {
  const [A, setA] = useState(6)
  const [B, setB] = useState(9)
  const g = mdc(A, B)
  const a1 = A / g, b1 = B / g
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Colocando o fator comum em evidência</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Coeficiente de x²" valor={A} min={1} max={30} passo={1} aoMudar={setA} />
        <Deslizante rotulo="Coeficiente de x" valor={B} min={1} max={30} passo={1} aoMudar={setB} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {A}x² + {B}x: o maior número que divide {A} e {B} é <strong>{g}</strong>, e os dois termos têm x. Então o fator comum é <strong>{g === 1 ? '' : g}x</strong>.
        <br />{A}x² + {B}x = {g === 1 ? '' : g}x · ({a1 === 1 ? '' : a1}x + {b1}). Para conferir, distribua: {g === 1 ? '' : g}x · {a1 === 1 ? '' : a1}x = {A}x² e {g === 1 ? '' : g}x · {b1} = {B}x.
      </p>
    </div>
  )
}
