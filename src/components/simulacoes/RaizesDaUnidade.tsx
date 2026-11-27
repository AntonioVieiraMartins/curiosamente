import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// As n raízes de zⁿ = 1 formam um polígono regular de n lados inscrito no círculo de raio 1
export default function RaizesDaUnidade() {
  const [n, setN] = useState(5)
  const E = 70
  const pts = Array.from({ length: n }, (_, k) => {
    const g = (2 * Math.PI * k) / n
    return { x: 150 + E * Math.cos(g), y: 100 - E * Math.sin(g), re: Math.cos(g), im: Math.sin(g), grau: (360 * k) / n }
  })
  const br = (v: number) => (Math.abs(v) < 5e-4 ? '0' : v.toFixed(3).replace('.', ','))

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Raízes de zⁿ = 1</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full max-w-sm mx-auto rounded-2xl bg-fundo" role="img" aria-label={`As ${n} raízes de z elevado a ${n} igual a 1`}>
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-borda)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-borda)" />
        <circle cx={150} cy={100} r={E} fill="none" stroke="var(--color-suave)" strokeDasharray="3 3" />
        <polygon points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="var(--color-azul)" fillOpacity={0.12} stroke="var(--color-azul)" strokeWidth={1.5} />
        {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={4.5} fill={i === 0 ? 'var(--color-verde)' : 'var(--color-coral)'} />)}
      </svg>
      <div className="mt-3"><Deslizante rotulo="Expoente n" valor={n} min={2} max={12} aoMudar={setN} /></div>
      <div className="mt-3 max-h-40 overflow-y-auto rounded-2xl bg-fundo p-3 text-sm" aria-live="polite">
        {pts.map((p, i) => <p key={i}>z<sub>{i}</sub> a{p.grau.toFixed(1).replace('.', ',')}°: {br(p.re)} {p.im < 0 ? '−' : '+'} {br(Math.abs(p.im))}i</p>)}
      </div>
      <p className="mt-2 text-sm text-suave">As {n} raízes dividem o círculo em {n} partes iguais de {(360 / n).toFixed(1).replace('.', ',')}°. Uma delas é sempre z = 1.</p>
    </div>
  )
}
