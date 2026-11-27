import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { num } from './geo/coords'

// |x − a| < b pinta o miolo (perto de a); |x − a| > b pinta as pontas (longe de a)
export default function InequacaoModularNaReta() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(3)
  const [perto, setPerto] = useState(true)
  const X = (v: number) => 20 + ((v + 12) / 24) * 260
  const marcas = Array.from({ length: 13 }, (_, i) => -12 + i * 2)
  const e = a - b
  const d = a + b

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Perto ou longe de a</p>
      <div className="mt-2 flex gap-2">
        {[true, false].map((v) => (
          <button
            key={String(v)}
            type="button"
            onClick={() => setPerto(v)}
            aria-pressed={perto === v}
            className={`min-h-[44px] rounded-full px-4 text-sm font-semibold ${perto === v ? 'bg-azul text-white' : 'bg-fundo'}`}
          >
            {v ? '|x − a| < b (perto)' : '|x − a| > b (longe)'}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 300 80" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Reta numérica com a região que satisfaz a inequação pintada">
        {perto ? (
          <rect x={X(e)} y={36} width={X(d) - X(e)} height={10} fill="var(--color-verde)" fillOpacity="0.55" />
        ) : (
          <>
            <rect x={20} y={36} width={Math.max(X(e) - 20, 0)} height={10} fill="var(--color-coral)" fillOpacity="0.55" />
            <rect x={X(d)} y={36} width={Math.max(280 - X(d), 0)} height={10} fill="var(--color-coral)" fillOpacity="0.55" />
          </>
        )}
        <line x1={20} y1={41} x2={280} y2={41} stroke="var(--color-texto)" strokeWidth="1.5" />
        {marcas.map((k) => (
          <g key={k}>
            <line x1={X(k)} y1={37} x2={X(k)} y2={45} stroke="var(--color-texto)" strokeWidth="1" />
            <text x={X(k)} y={62} textAnchor="middle" fontSize="8" fill="var(--color-suave)">{k}</text>
          </g>
        ))}
        {[e, d].map((p) => (
          <circle key={p} cx={X(p)} cy={41} r="5" fill="var(--color-fundo)" stroke="var(--color-texto)" strokeWidth="2" />
        ))}
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="a (centro)" valor={a} min={-6} max={6} aoMudar={setA} />
        <Deslizante rotulo="b (distância)" valor={b} min={1} max={6} aoMudar={setB} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {perto
          ? `|x − ${num(a)}| < ${num(b)} vale para ${num(e)} < x < ${num(d)}: um intervalo só, no miolo.`
          : `|x − ${num(a)}| > ${num(b)} vale para x < ${num(e)} ou x > ${num(d)}: duas pontas, uma de cada lado.`}{' '}
        As bolinhas vazias mostram que {num(e)} e {num(d)} ficam de fora.
      </p>
    </div>
  )
}
