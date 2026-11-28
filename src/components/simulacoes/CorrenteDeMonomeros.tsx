import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Polietileno: n moléculas de eteno (C₂H₄, 28 g/mol) viram uma cadeia −(CH₂−CH₂)ₙ−.
const POTENCIAS = [1, 2, 3, 4, 5]
const fmt = (n: number) => n.toLocaleString('pt-BR')

export default function CorrenteDeMonomeros() {
  const [exp, setExp] = useState(1)
  const n = Math.pow(10, exp)
  const massa = n * 28
  const carbonos = n * 2
  const comprimento = n * 0.25 // nanômetros, aproximado: cada unidade tem uns 0,25 nm
  const visiveis = Math.min(n, 12)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Engate monômeros e veja a corrente crescer</p>
      <svg viewBox="0 0 300 50" className="mt-3 h-auto w-full" role="img" aria-label={`Cadeia com ${n} unidades de eteno`}>
        {Array.from({ length: visiveis }, (_, k) => (
          <g key={k}>
            <circle cx={14 + k * 23} cy={25} r={8} fill="var(--color-azul-claro)" stroke="var(--color-azul)" />
            {k < visiveis - 1 && <line x1={22 + k * 23} y1={25} x2={29 + k * 23} y2={25} stroke="var(--color-texto)" strokeWidth={2} />}
          </g>
        ))}
        {n > 12 && <text x={292} y={29} fontSize={12} textAnchor="end" fill="var(--color-suave)">…</text>}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Número de monômeros">
        {POTENCIAS.map((p) => (
          <button key={p} type="button" aria-pressed={p === exp} onClick={() => setExp(p)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${p === exp ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{fmt(Math.pow(10, p))}</button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Carbonos</p><p className="font-serif text-lg">{fmt(carbonos)}</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Massa molar</p><p className="font-serif text-lg">{fmt(massa)} g/mol</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Comprimento</p><p className="font-serif text-lg">{comprimento >= 1000 ? `${fmt(comprimento / 1000)} µm` : `${fmt(comprimento)} nm`}</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fmt(n)} monômeros de eteno (C₂H₄) ligados formam uma cadeia de polietileno com {fmt(carbonos)} carbonos. {n < 1000 ? 'Ainda é pequena: seria uma cera ou um óleo.' : 'Com milhares de unidades, as cadeias longas se enroscam umas nas outras como macarrão, e surge um plástico resistente, como o das sacolas.'} Esticada, ela teria uns {comprimento >= 1000 ? `${fmt(comprimento / 1000)} micrômetros` : `${fmt(comprimento)} nanômetros`}. Valores aproximados.
      </p>
    </div>
  )
}
