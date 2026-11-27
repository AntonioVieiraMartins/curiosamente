import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Velocidades típicas aproximadas: fibras C (sem mielina) ~1 m/s, fibras A-delta (pouca mielina) ~15 m/s, fibras A-alfa (muita mielina) ~100 m/s
const fibras = [
  { nome: 'Sem mielina (fibra C)', v: 1, cor: 'var(--color-coral)' },
  { nome: 'Pouca mielina (A-delta)', v: 15, cor: 'var(--color-amarelo)' },
  { nome: 'Muita mielina (A-alfa)', v: 100, cor: 'var(--color-verde)' },
]
export default function VelocidadeDoImpulso() {
  const [d, setD] = useState(1.7)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Do dedão do pé ao cérebro</p>
      <div className="mt-3">
        <Deslizante rotulo="Distância percorrida (m)" valor={d} min={0.1} max={1.8} passo={0.1} aoMudar={setD} />
      </div>
      <ul aria-live="polite" className="mt-3 space-y-2">
        {fibras.map((f) => {
          const ms = (d / f.v) * 1000
          return (
            <li key={f.nome} className="rounded-2xl bg-fundo p-3 text-[15px]">
              <span className="font-semibold">{f.nome}</span>: {f.v} m/s, chega em <strong>{ms >= 1000 ? `${(ms / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} s` : `${Math.round(ms)} ms`}</strong>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-superficie"><div className="h-full" style={{ width: `${Math.min(100, (ms / 1800) * 100)}%`, background: f.cor }} /></div>
            </li>
          )
        })}
      </ul>
      <p className="mt-2 text-sm text-suave">Tempo = distância ÷ velocidade. É por isso que, ao bater o dedo do pé, primeiro vem a pontada, e só depois a dor que arde. Valores aproximados.</p>
    </div>
  )
}
