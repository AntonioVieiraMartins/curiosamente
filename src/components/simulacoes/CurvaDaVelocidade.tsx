import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Concentração do reagente caindo com o tempo (exponencial, ilustrativa): começa com 1,0 mol/L.
// A velocidade média num intervalo é a queda da concentração dividida pelo tempo.
const conc = (t: number) => 1.0 * Math.exp(-t / 20)

export default function CurvaDaVelocidade() {
  const [a, setA] = useState(0)
  const [b, setB] = useState(10)
  const t1 = Math.min(a, b)
  const t2 = Math.max(a, b)
  const v = t2 > t1 ? (conc(t1) - conc(t2)) / (t2 - t1) : 0
  const X = (t: number) => 25 + (t / 60) * 265
  const Y = (c: number) => 115 - c * 100
  const pts = Array.from({ length: 61 }, (_, t) => `${X(t)},${Y(conc(t))}`).join(' ')
  const fmt = (n: number, d = 3) => n.toLocaleString('pt-BR', { maximumFractionDigits: d })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A reação começa rápida e vai ficando lenta</p>
      <svg viewBox="0 0 300 130" className="mt-3 h-auto w-full" role="img" aria-label="Concentração do reagente ao longo do tempo">
        <line x1={25} y1={115} x2={295} y2={115} stroke="var(--color-borda)" />
        <line x1={25} y1={10} x2={25} y2={115} stroke="var(--color-borda)" />
        <polyline points={pts} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        {t2 > t1 && <line x1={X(t1)} y1={Y(conc(t1))} x2={X(t2)} y2={Y(conc(t2))} stroke="var(--color-coral)" strokeWidth={2} />}
        <circle cx={X(t1)} cy={Y(conc(t1))} r={4} fill="var(--color-coral)" />
        <circle cx={X(t2)} cy={Y(conc(t2))} r={4} fill="var(--color-coral)" />
        <text x={28} y={18} fontSize={10} fill="var(--color-suave)">mol/L de reagente</text>
        <text x={293} y={127} fontSize={10} textAnchor="end" fill="var(--color-suave)">60 min</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">Início do intervalo: {a} min
          <input type="range" min={0} max={60} step={5} value={a} onChange={(e) => setA(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-coral)]" />
        </label>
        <label className="block text-sm font-semibold">Fim do intervalo: {b} min
          <input type="range" min={0} max={60} step={5} value={b} onChange={(e) => setB(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-coral)]" />
        </label>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {t2 > t1 ? <>De {t1} a {t2} min, a concentração caiu de {fmt(conc(t1), 2)} para {fmt(conc(t2), 2)} mol/L. Velocidade média = {fmt(conc(t1) - conc(t2), 2)} ÷ {t2 - t1} = <strong>{fmt(v)} mol/L por minuto</strong>. </> : 'Escolha dois instantes diferentes. '}
        Compare um intervalo no começo com um no fim: no começo há mais reagente, mais choques e a reação é mais rápida. Curva ilustrativa.
      </p>
    </div>
  )
}
