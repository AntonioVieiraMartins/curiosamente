import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { num } from './geo/coords'

// |x − a| = b: quem está a b passos de a? Dois pontos (um de cada lado), um ponto (b = 0) ou nenhum (b < 0)
export default function EquacaoModularNaReta() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)
  const X = (v: number) => 20 + ((v + 12) / 24) * 260
  const marcas = Array.from({ length: 13 }, (_, i) => -12 + i * 2)
  const sol = b < 0 ? [] : b === 0 ? [a] : [a - b, a + b]

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Resolver |x − a| = b</p>
      <svg viewBox="0 0 300 90" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Soluções de |x − ${a}| = ${b}: ${sol.length ? sol.join(' e ') : 'nenhuma'}`}>
        <line x1={20} y1={55} x2={280} y2={55} stroke="var(--color-texto)" strokeWidth="1.5" />
        {marcas.map((k) => (
          <g key={k}>
            <line x1={X(k)} y1={51} x2={X(k)} y2={59} stroke="var(--color-texto)" strokeWidth="1" />
            <text x={X(k)} y={73} textAnchor="middle" fontSize="8" fill="var(--color-suave)">{k}</text>
          </g>
        ))}
        <circle cx={X(a)} cy={55} r="5" fill="var(--color-azul)" />
        <text x={X(a)} y={36} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--color-azul)">a</text>
        {sol.map((s) => (
          <g key={s}>
            <line x1={X(a)} y1={44} x2={X(s)} y2={44} stroke="var(--color-coral)" strokeWidth="2.5" />
            <circle cx={X(s)} cy={55} r="6" fill="var(--color-coral)" />
          </g>
        ))}
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="a (centro)" valor={a} min={-8} max={8} aoMudar={setA} />
        <Deslizante rotulo="b (distância pedida)" valor={b} min={-3} max={8} aoMudar={setB} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {b < 0
          ? `Distância não pode ser negativa: |x − ${num(a)}| = ${num(b)} não tem solução.`
          : b === 0
            ? `Só o próprio ${num(a)} está a distância 0 de si mesmo: uma solução, x = ${num(a)}.`
            : `Dois pontos estão a ${num(b)} de ${num(a)}: x = ${num(a)} − ${num(b)} = ${num(a - b)} e x = ${num(a)} + ${num(b)} = ${num(a + b)}.`}
      </p>
    </div>
  )
}
