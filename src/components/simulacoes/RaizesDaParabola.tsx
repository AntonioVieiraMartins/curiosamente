import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// a x² + b x + c = 0: o discriminante diz quantas vezes a parábola cruza o eixo
export default function RaizesDaParabola() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(-2)
  const [c, setC] = useState(-3)
  const d = b * b - 4 * a * c
  const x = (v: number) => 150 + v * 24
  const y = (v: number) => 100 - v * 6
  const pts: string[] = []
  if (a !== 0) {
    for (let v = -6; v <= 6.001; v += 0.2) {
      const val = a * v * v + b * v + c
      if (Math.abs(val) < 16) pts.push(`${x(v).toFixed(1)},${y(val).toFixed(1)}`)
    }
  }
  const raizes = a !== 0 && d >= 0 ? [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)] : []
  const fmt = (v: number) => (Math.round(v * 100) / 100).toString().replace('.', ',')
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Raízes e discriminante</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full" role="img" aria-label="Parábola e seus cruzamentos com o eixo x">
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-suave)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-suave)" />
        {pts.length > 1 && <polyline points={pts.join(' ')} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />}
        {raizes.map((r, i) => <circle key={i} cx={x(r)} cy={100} r={5} fill="var(--color-coral)" />)}
      </svg>
      <Deslizante rotulo="a (de x²)" valor={a} min={-3} max={3} passo={1} aoMudar={setA} />
      <Deslizante rotulo="b (de x)" valor={b} min={-8} max={8} passo={1} aoMudar={setB} />
      <Deslizante rotulo="c (termo livre)" valor={c} min={-8} max={8} passo={1} aoMudar={setC} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a === 0
          ? 'Com a = 0 deixa de ser equação do 2º grau. Escolha a diferente de 0.'
          : (<>
            Δ = {b}² − 4 · {a} · ({c}) = <strong>{d}</strong>.{' '}
            {d > 0 && <>Duas raízes: x = {fmt(raizes[0])} e x = {fmt(raizes[1])}.</>}
            {d === 0 && <>Uma raiz só: x = {fmt(raizes[0])} (a parábola encosta no eixo).</>}
            {d < 0 && <>Nenhuma raiz real: a parábola não toca o eixo.</>}
          </>)}
      </p>
    </div>
  )
}
