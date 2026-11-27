import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Cada equação y = mx + b é uma reta; a solução do sistema é o ponto em que se cruzam
const fmt = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',')
const termo = (m: number, b: number) => `y = ${m === 1 ? '' : m === -1 ? '−' : fmt(m)}x ${b >= 0 ? '+' : '−'} ${fmt(Math.abs(b))}`

export default function RetasDoSistema() {
  const [m1, setM1] = useState(2)
  const [b1, setB1] = useState(1)
  const [m2, setM2] = useState(-1)
  const [b2, setB2] = useState(7)
  const e = 20
  const px = (v: number) => 120 + v * e
  const py = (v: number) => 120 - v * e
  const reta = (m: number, b: number) => ({ x1: px(-6), y1: py(-6 * m + b), x2: px(6), y2: py(6 * m + b) })
  const r1 = reta(m1, b1)
  const r2 = reta(m2, b2)
  const concorrem = m1 !== m2
  const xs = concorrem ? (b2 - b1) / (m1 - m2) : 0
  const ys = m1 * xs + b1
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Duas retas, um sistema</p>
      <svg viewBox="0 0 240 240" className="mx-auto mt-3 w-full max-w-[300px]" role="img" aria-label="Duas retas no plano cartesiano">
        {Array.from({ length: 13 }, (_, i) => (
          <g key={i}>
            <line x1={px(i - 6)} y1={0} x2={px(i - 6)} y2={240} stroke="var(--color-borda)" strokeWidth={i === 6 ? 1.5 : 0.5} />
            <line x1={0} y1={py(i - 6)} x2={240} y2={py(i - 6)} stroke="var(--color-borda)" strokeWidth={i === 6 ? 1.5 : 0.5} />
          </g>
        ))}
        <line {...r1} stroke="var(--color-coral)" strokeWidth={2.5} />
        <line {...r2} stroke="var(--color-azul)" strokeWidth={2.5} />
        {concorrem && Math.abs(xs) <= 6 && Math.abs(ys) <= 6 && <circle cx={px(xs)} cy={py(ys)} r={5} fill="var(--color-verde)" />}
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Reta 1: inclinação" valor={m1} min={-3} max={3} passo={1} aoMudar={setM1} />
        <Deslizante rotulo="Reta 1: onde corta o eixo y" valor={b1} min={-5} max={5} passo={1} aoMudar={setB1} />
        <Deslizante rotulo="Reta 2: inclinação" valor={m2} min={-3} max={3} passo={1} aoMudar={setM2} />
        <Deslizante rotulo="Reta 2: onde corta o eixo y" valor={b2} min={-5} max={5} passo={1} aoMudar={setB2} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Reta 1 (coral): {termo(m1, b1)}. Reta 2 (azul): {termo(m2, b2)}.<br />
        {concorrem
          ? <>Elas se cruzam em um ponto: x = <strong>{fmt(xs)}</strong> e y = <strong>{fmt(ys)}</strong>. É a <strong>única solução</strong> do sistema.</>
          : b1 === b2
            ? <>As retas são a mesma: o sistema tem <strong>infinitas soluções</strong>.</>
            : <>As retas são paralelas e nunca se cruzam: o sistema <strong>não tem solução</strong>.</>}
      </p>
    </div>
  )
}
