import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Girar ou espelhar um triângulo não muda lados nem ângulos: continua congruente
type P = { x: number; y: number }
const base: P[] = [{ x: 0, y: 0 }, { x: 70, y: 0 }, { x: 25, y: -50 }]
const nomes = ['A', 'B', 'C']
const cor = ['var(--color-azul)', 'var(--color-coral)', 'var(--color-verde)']
const dist = (p: P, q: P) => Math.hypot(p.x - q.x, p.y - q.y)

export default function TriangulosCorrespondentes() {
  const [giro, setGiro] = useState(40)
  const [espelho, setEspelho] = useState(false)
  const rad = (giro * Math.PI) / 180
  const centro = { x: 32, y: -17 }
  const mover = (p: P): P => {
    const x = (espelho ? -1 : 1) * (p.x - centro.x)
    const y = p.y - centro.y
    return { x: 190 + x * Math.cos(rad) - y * Math.sin(rad), y: 70 + x * Math.sin(rad) + y * Math.cos(rad) }
  }
  const a = base.map((p) => ({ x: p.x + 50, y: p.y + 85 }))
  const b = base.map(mover)
  const pts = (l: P[]) => l.map((p) => `${p.x},${p.y}`).join(' ')
  const lados = [[0, 1], [1, 2], [2, 0]]
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Peças correspondentes</p>
      <svg viewBox="0 0 280 140" className="mt-3 w-full" role="img" aria-label="Dois triângulos iguais, o da direita girado ou espelhado">
        <polygon points={pts(a)} fill="var(--color-azul)" opacity="0.15" stroke="var(--color-texto)" />
        <polygon points={pts(b)} fill="var(--color-azul)" opacity="0.15" stroke="var(--color-texto)" />
        {a.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={5} fill={cor[i]} />)}
        {b.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={5} fill={cor[i]} />)}
        {a.map((p, i) => <text key={i} x={p.x + (i === 1 ? 8 : -12)} y={p.y + (i === 2 ? -8 : 14)} fontSize="12" fill="var(--color-texto)">{nomes[i]}</text>)}
        {b.map((p, i) => <text key={i} x={p.x + 8} y={p.y - 8} fontSize="12" fill="var(--color-texto)">{nomes[i]}'</text>)}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <div className="min-w-[200px] flex-1"><Deslizante rotulo="Giro (graus)" valor={giro} min={0} max={360} passo={10} aoMudar={setGiro} /></div>
        <button type="button" className={botao(espelho)} onClick={() => setEspelho(!espelho)}>{espelho ? 'Espelhado' : 'Espelhar'}</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {lados.map(([i, j]) => `${nomes[i]}${nomes[j]} = ${(dist(a[i], a[j]) / 10).toFixed(1).replace('.', ',')} e ${nomes[i]}'${nomes[j]}' = ${(dist(b[i], b[j]) / 10).toFixed(1).replace('.', ',')}`).join(' · ')}.
        Mesmo girando ou espelhando, os lados e os ângulos <strong>correspondentes</strong> continuam iguais.
      </p>
    </div>
  )
}
