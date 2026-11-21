import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Com limite de recursos (capacidade de suporte K), o crescimento vira uma curva em S
export default function CrescimentoLogistico() {
  const [k, setK] = useState(1000)
  const [r, setR] = useState(50)
  const anos = 30
  const passo = 0.1
  const logistico: number[] = []
  const livre: number[] = []
  let n = 10
  let l = 10
  for (let i = 0; i <= anos / passo; i++) {
    if (i % 10 === 0) { logistico.push(n); livre.push(l) }
    n += (r / 100) * n * (1 - n / k) * passo
    l += (r / 100) * l * passo
  }
  const teto = k * 1.2
  const x = (t: number) => 30 + (t / anos) * 350
  const y = (v: number) => 170 - (Math.min(v, teto) / teto) * 150
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Curva em S: crescimento com limite</p>
      <svg viewBox="0 0 400 190" className="mt-3 w-full" role="img" aria-label={`A população se aproxima de ${k}`}>
        <line x1="30" y1="170" x2="385" y2="170" stroke="var(--color-borda)" />
        <line x1="30" y1="15" x2="30" y2="170" stroke="var(--color-borda)" />
        <line x1="30" y1={y(k)} x2="385" y2={y(k)} stroke="var(--color-azul)" strokeDasharray="5 4" />
        <text x="34" y={y(k) - 4} fontSize="11" fill="var(--color-azul)">K = {k.toLocaleString('pt-BR')}</text>
        <polyline fill="none" stroke="var(--color-coral)" strokeWidth="2" strokeDasharray="3 3" points={livre.map((v, t) => `${x(t)},${y(v)}`).join(' ')} />
        <polyline fill="none" stroke="var(--color-verde)" strokeWidth="3" points={logistico.map((v, t) => `${x(t)},${y(v)}`).join(' ')} />
        <text x="372" y="186" fontSize="11" fill="var(--color-suave)">{anos} anos</text>
      </svg>
      <p className="text-sm text-suave">Verde: com limite. Pontilhado coral: sem limite (cortado no alto do gráfico).</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Capacidade de suporte (K)" valor={k} min={200} max={2000} passo={100} aoMudar={setK} />
        <Deslizante rotulo="Ritmo de crescimento por ano (%)" valor={r} min={10} max={100} passo={10} aoMudar={setR} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        No começo, a curva verde é igual à pontilhada. Perto de K, falta comida e espaço, o crescimento diminui e a população se estabiliza em torno de {k.toLocaleString('pt-BR')}. O ponto mais veloz fica na metade, perto de {(k / 2).toLocaleString('pt-BR')}.
      </p>
    </div>
  )
}
