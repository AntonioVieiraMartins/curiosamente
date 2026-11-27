import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { num } from './geo/coords'

// Termos de uma PG como barras: cada barra é a anterior vezes q
export default function BarrasDaPG() {
  const [a1, setA1] = useState(2)
  const [q, setQ] = useState(2)
  const [n, setN] = useState(8)
  const termos = Array.from({ length: n }, (_, i) => a1 * Math.pow(q, i))
  const an = termos[n - 1]
  const soma = q === 1 ? a1 * n : (a1 * (Math.pow(q, n) - 1)) / (q - 1)
  const m = Math.max(...termos.map(Math.abs), 1e-9)
  const larg = 280 / n
  const zero = 100

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Progressão geométrica: multiplica pela mesma coisa a cada passo</p>
      <svg viewBox="0 0 300 200" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Barras dos ${n} primeiros termos da PG`}>
        <line x1={10} y1={zero} x2={295} y2={zero} stroke="var(--color-texto)" strokeOpacity="0.6" />
        {termos.map((t, i) => {
          const h = (Math.abs(t) / m) * 85
          return (
            <rect key={i} x={14 + i * larg} y={t >= 0 ? zero - h : zero} width={larg - 3} height={Math.max(h, 1)} fill={i === n - 1 ? 'var(--color-coral)' : 'var(--color-verde)'} fillOpacity="0.75" />
          )
        })}
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Primeiro termo (a₁)" valor={a1} min={1} max={10} aoMudar={setA1} />
        <Deslizante rotulo="Razão (q)" valor={q} min={-3} max={3} passo={0.5} aoMudar={setQ} />
        <Deslizante rotulo="Quantos termos (n)" valor={n} min={2} max={14} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        aₙ = a₁·qⁿ⁻¹ = {num(a1)}·({num(q)})^{n - 1} = <strong>{num(an)}</strong>. Soma dos {n} termos: <strong>{num(soma)}</strong>.{' '}
        {q > 1 ? 'q maior que 1: cresce cada vez mais rápido.' : q === 1 ? 'q = 1: todos iguais.' : q > 0 ? 'q entre 0 e 1: encolhe, aproximando-se de zero.' : q === 0 ? 'q = 0: depois do primeiro, tudo zero.' : 'q negativo: os sinais se alternam.'}
      </p>
    </div>
  )
}
