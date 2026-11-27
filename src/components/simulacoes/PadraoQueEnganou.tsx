import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Regiões de um círculo cortado por todas as cordas entre n pontos: 1, 2, 4, 8, 16, 31...
const comb = (a: number, b: number) => {
  let r = 1
  for (let i = 1; i <= b; i++) r = (r * (a - b + i)) / i
  return Math.round(r)
}

export default function PadraoQueEnganou() {
  const [n, setN] = useState(5)
  const regioes = comb(n, 4) + comb(n, 2) + 1
  const esperado = Math.pow(2, n - 1)
  const pontos = Array.from({ length: n }, (_, i) => {
    const ang = (i / n) * 2 * Math.PI - Math.PI / 2
    return { x: 100 + 85 * Math.cos(ang), y: 100 + 85 * Math.sin(ang) }
  })
  const cordas = []
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) cordas.push([pontos[i], pontos[j]])
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O padrão que enganou</p>
      <svg viewBox="0 0 200 200" className="mx-auto mt-3 w-full max-w-[240px]" role="img" aria-label={`Círculo com ${n} pontos e todas as cordas`}>
        <circle cx={100} cy={100} r={85} fill="none" stroke="var(--color-texto)" />
        {cordas.map(([a, b], i) => (
          <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--color-azul)" strokeWidth={1.2} />
        ))}
        {pontos.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="var(--color-coral)" />)}
      </svg>
      <Deslizante rotulo="Pontos no círculo" valor={n} min={1} max={9} passo={1} aoMudar={setN} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com {n} {n === 1 ? 'ponto' : 'pontos'}, o círculo fica com <strong>{regioes}</strong> regiões. O padrão “dobra a cada ponto” previa {esperado}.
        {regioes === esperado ? ' Por enquanto, bate!' : ' Já não bate: o padrão quebrou.'}
      </p>
    </div>
  )
}
