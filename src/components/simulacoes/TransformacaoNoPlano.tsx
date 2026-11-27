import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Uma matriz 2×2 transforma pontos do plano: gira, estica, inclina, espelha
const FORMA: [number, number][] = [[0, 0], [1, 0], [1, 1], [0, 1]]
const PRESETS: { nome: string; m: [number, number, number, number] }[] = [
  { nome: 'Original', m: [1, 0, 0, 1] },
  { nome: 'Dobrar', m: [2, 0, 0, 2] },
  { nome: 'Esticar x', m: [2, 0, 0, 1] },
  { nome: 'Inclinar', m: [1, 1, 0, 1] },
  { nome: 'Espelhar', m: [-1, 0, 0, 1] },
  { nome: 'Girar 90°', m: [0, -1, 1, 0] },
]

export default function TransformacaoNoPlano() {
  const [m, setM] = useState<[number, number, number, number]>([1, 1, 0, 1])
  const [a, b, c, d] = m
  const det = a * d - b * c
  const T = ([x, y]: [number, number]): [number, number] => [a * x + b * y, c * x + d * y]
  const E = 45
  const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${(150 + x * E).toFixed(1)},${(100 - y * E).toFixed(1)}`).join('') + 'Z'
  const set = (idx: number, v: number) => setM((o) => o.map((x, i) => (i === idx ? v : x)) as [number, number, number, number])

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Uma matriz que transforma o plano</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button key={p.nome} type="button" onClick={() => setM(p.m)} className="min-h-11 rounded-full border border-borda bg-superficie px-3 text-sm font-semibold">{p.nome}</button>
        ))}
      </div>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Quadrado original e quadrado transformado">
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-borda)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-borda)" />
        <path d={path(FORMA)} fill="var(--color-suave)" opacity={0.2} stroke="var(--color-suave)" strokeDasharray="3 3" />
        <path d={path(FORMA.map(T))} fill="var(--color-azul)" opacity={0.35} stroke="var(--color-azul)" strokeWidth={2} />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="a" valor={a} min={-2} max={2} passo={0.5} aoMudar={(v) => set(0, v)} />
        <Deslizante rotulo="b" valor={b} min={-2} max={2} passo={0.5} aoMudar={(v) => set(1, v)} />
        <Deslizante rotulo="c" valor={c} min={-2} max={2} passo={0.5} aoMudar={(v) => set(2, v)} />
        <Deslizante rotulo="d" valor={d} min={-2} max={2} passo={0.5} aoMudar={(v) => set(3, v)} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Matriz [{a}, {b} ; {c}, {d}]. O ponto (1, 0) vai para ({a}, {c}) e o (0, 1) vai para ({b}, {d}). Área do quadrado: 1 → <strong>{Math.abs(det).toLocaleString('pt-BR')}</strong> (|determinante| = |{a}·{d} − {b}·{c}|){det < 0 ? ', e o sinal negativo diz que a figura foi espelhada' : ''}{det === 0 ? ', e a figura ficou achatada numa reta' : ''}.
      </p>
    </div>
  )
}
