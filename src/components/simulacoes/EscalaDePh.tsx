import { useState } from 'react'
import { cartao } from '../ui/estilos'

// pH = −log[H⁺]. Cada unidade de pH a menos = 10 vezes mais H⁺. Valores típicos aproximados.
const EXEMPLOS: [number, string][] = [
  [1, 'suco gástrico'], [2, 'limão'], [3, 'vinagre, refrigerante'], [4, 'suco de tomate'], [5, 'café, chuva ácida leve'],
  [6, 'leite, saliva'], [7, 'água pura'], [7.4, 'sangue'], [8, 'água do mar'], [9, 'bicarbonato na água'],
  [10, 'leite de magnésia'], [11, 'amônia de limpeza'], [12, 'água sanitária'], [13, 'soda cáustica diluída'],
]

function cor(ph: number) {
  if (ph < 6.5) return 'var(--color-coral)'
  if (ph <= 7.5) return 'var(--color-verde)'
  return 'var(--color-azul)'
}
const sup: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
const pot = (n: number) => `10${[...String(n)].map((c) => sup[c]).join('')}`

export default function EscalaDePh() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(7)
  const vezes = Math.pow(10, Math.abs(b - a))
  const maisAcido = a < b ? 'A' : 'B'
  const ex = (ph: number) => EXEMPLOS.reduce((m, e) => (Math.abs(e[0] - ph) < Math.abs(m[0] - ph) ? e : m))[1]
  const X = (ph: number) => 10 + (ph / 14) * 280
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Compare dois pH</p>
      <svg viewBox="0 0 300 60" className="mt-3 h-auto w-full" role="img" aria-label={`Escala de pH com A em ${a} e B em ${b}`}>
        {Array.from({ length: 14 }, (_, k) => (
          <rect key={k} x={X(k)} y={20} width={280 / 14} height={16} fill={cor(k + 0.5)} opacity={0.25 + (Math.abs(k + 0.5 - 7) / 7) * 0.6} />
        ))}
        {[0, 7, 14].map((v) => <text key={v} x={X(v)} y={52} fontSize={10} textAnchor="middle" fill="var(--color-suave)">{v}</text>)}
        <text x={X(a)} y={14} fontSize={12} fontWeight={700} textAnchor="middle" fill="var(--color-texto)">A▼</text>
        <text x={X(b)} y={14} fontSize={12} fontWeight={700} textAnchor="middle" fill="var(--color-texto)">B▼</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">pH da amostra A: {a}
          <input type="range" min={0} max={14} value={a} onChange={(e) => setA(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-coral)]" />
        </label>
        <label className="block text-sm font-semibold">pH da amostra B: {b}
          <input type="range" min={0} max={14} value={b} onChange={(e) => setB(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-azul)]" />
        </label>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A (pH {a}, como {ex(a)}): [H⁺] = {pot(-a)} mol/L. B (pH {b}, como {ex(b)}): [H⁺] = {pot(-b)} mol/L.{' '}
        {a === b ? 'Mesmo pH, mesma acidez.' : <>A amostra <strong>{maisAcido}</strong> tem <strong>{vezes.toLocaleString('pt-BR')} vezes</strong> mais H⁺, embora a diferença na escala seja só de {Math.abs(b - a)} {Math.abs(b - a) === 1 ? 'unidade' : 'unidades'}.</>}
      </p>
    </div>
  )
}
