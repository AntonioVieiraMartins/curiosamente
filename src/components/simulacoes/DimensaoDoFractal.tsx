import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Dimensão por autossemelhança: se a figura é N cópias de si mesma reduzidas pelo fator s, então D = log N ÷ log s
const FIGURAS = [
  { nome: 'Segmento', n: 2, s: 2 },
  { nome: 'Quadrado', n: 4, s: 2 },
  { nome: 'Cubo', n: 8, s: 2 },
  { nome: 'Poeira de Cantor', n: 2, s: 3 },
  { nome: 'Curva de Koch', n: 4, s: 3 },
  { nome: 'Triângulo de Sierpinski', n: 3, s: 2 },
  { nome: 'Tapete de Sierpinski', n: 8, s: 3 },
]

export default function DimensaoDoFractal() {
  const [n, setN] = useState(3)
  const [s, setS] = useState(2)
  const dim = Math.log(n) / Math.log(s)
  const nome = FIGURAS.find((f) => f.n === n && f.s === s)?.nome
  const leitura = dim < 0.99 ? 'menos que uma linha (pontos espalhados)' : dim < 1.01 ? 'igual a uma linha' : dim < 1.99 ? 'mais que uma linha e menos que uma superfície' : dim < 2.01 ? 'igual a uma superfície' : dim < 2.99 ? 'mais que uma superfície' : 'igual a um sólido'

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Dimensão de uma figura autossemelhante</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {FIGURAS.map((f) => (
          <button key={f.nome} type="button" onClick={() => { setN(f.n); setS(f.s) }} aria-pressed={f.n === n && f.s === s} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${f.n === n && f.s === s ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>
            {f.nome}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Cópias (N)" valor={n} min={2} max={10} aoMudar={setN} />
        <Deslizante rotulo="Redução (fator s)" valor={s} min={2} max={5} aoMudar={setS} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {nome ? <strong>{nome}: </strong> : null}
        a figura é {n} cópias de si mesma, cada uma {s} vezes menor. D = log {n} ÷ log {s} = <strong>{br(dim, 3)}</strong>: {leitura}.
      </p>
    </div>
  )
}
