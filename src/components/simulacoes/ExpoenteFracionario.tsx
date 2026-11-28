import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { br } from './formatoFisica'

// a^(m/n) = (raiz n-ésima de a) elevada a m: primeiro a raiz (o "denominador"), depois a potência (o "numerador")
const BASES = [4, 8, 9, 16, 27, 64, 81]
const EXPOENTES = [
  { m: 1, n: 2 }, { m: 1, n: 3 }, { m: 2, n: 3 }, { m: 3, n: 2 }, { m: 3, n: 4 }, { m: -1, n: 2 },
]
const indice = (n: number) => (n === 2 ? '√' : n === 3 ? '∛' : '∜')

export default function ExpoenteFracionario() {
  const [a, setA] = useState(8)
  const [e, setE] = useState(2)
  const { m, n } = EXPOENTES[e]
  const raiz = Math.pow(a, 1 / n)
  const resultado = Math.pow(a, m / n)
  const raizInteira = Math.abs(raiz - Math.round(raiz)) < 1e-9

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Expoente em fração: o de baixo é raiz, o de cima é potência</p>
      <p className="mt-3 text-sm font-semibold">Base</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Base">
        {BASES.map((b) => (
          <button key={b} type="button" aria-pressed={b === a} onClick={() => setA(b)} className={`min-h-11 min-w-11 rounded-full border px-3 font-semibold ${b === a ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{b}</button>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold">Expoente</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Expoente">
        {EXPOENTES.map((x, k) => (
          <button key={k} type="button" aria-pressed={k === e} onClick={() => setE(k)} className={`min-h-11 rounded-full border px-4 font-mono font-semibold ${k === e ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.m}/{x.n}</button>
        ))}
      </div>
      <ol className="mt-4 space-y-2 rounded-2xl bg-fundo p-4 text-[15px]" aria-live="polite">
        <li>1. O <strong>denominador {n}</strong> pede a raiz: {indice(n)}{a} = <strong>{br(raiz, 3)}</strong>{raizInteira ? '' : ' (não é exata)'}.</li>
        <li>2. O <strong>numerador {m}</strong> pede a potência: ({br(raiz, 3)})<sup>{m}</sup>{m < 0 ? ' (expoente negativo: um dividido pelo resultado)' : ''}.</li>
        <li>3. Resultado: {a}<sup>{m}/{n}</sup> = <strong>{br(resultado, 4)}</strong>.</li>
      </ol>
    </div>
  )
}
