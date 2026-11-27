import { useState } from 'react'
import { cartao, botaoPrimario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Paradoxo do aniversário (ignora 29 de fevereiro): P(alguma coincidência) = 1 − 365·364·…/365ⁿ
function chance(n: number) {
  let semCoincidencia = 1
  for (let i = 0; i < n; i++) semCoincidencia *= (365 - i) / 365
  return 1 - semCoincidencia
}

export default function ParadoxoDoAniversario() {
  const [n, setN] = useState(23)
  const [res, setRes] = useState<{ rodadas: number; achou: number } | null>(null)
  const p = chance(n)

  const simular = () => {
    let achou = 0
    const rodadas = 1000
    for (let r = 0; r < rodadas; r++) {
      const vistos = new Set<number>()
      for (let i = 0; i < n; i++) {
        const d = Math.floor(Math.random() * 365)
        if (vistos.has(d)) { achou++; break }
        vistos.add(d)
      }
    }
    setRes({ rodadas, achou })
  }

  // gráfico da chance de 1 a 60 pessoas
  const curva = Array.from({ length: 60 }, (_, i) => `${(20 + (i / 59) * 270).toFixed(1)},${(100 - chance(i + 1) * 90).toFixed(1)}`).join(' ')
  const xAtual = 20 + ((Math.min(n, 60) - 1) / 59) * 270

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Aniversários iguais numa sala</p>
      <svg viewBox="0 0 300 115" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Chance de dois aniversários iguais, de 1 a 60 pessoas">
        <line x1={20} y1={55} x2={290} y2={55} stroke="var(--color-suave)" strokeDasharray="3 3" />
        <polyline points={curva} fill="none" stroke="var(--color-azul)" strokeWidth={2} />
        <line x1={xAtual} y1={10} x2={xAtual} y2={100} stroke="var(--color-coral)" />
        <text x={22} y={50} fontSize={9} fill="var(--color-suave)">50%</text>
        <text x={20} y={112} fontSize={9} fill="var(--color-suave)">1 pessoa</text>
        <text x={250} y={112} fontSize={9} fill="var(--color-suave)">60</text>
      </svg>
      <div className="mt-3"><Deslizante rotulo="Pessoas na sala" valor={n} min={2} max={60} aoMudar={(v) => { setN(v); setRes(null) }} /></div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Chance de pelo menos duas fazerem aniversário no mesmo dia: <strong>{(p * 100).toFixed(1).replace('.', ',')}%</strong>.
        {res ? <> Em {res.rodadas} salas sorteadas, {res.achou} tiveram coincidência ({((res.achou / res.rodadas) * 100).toFixed(1).replace('.', ',')}%).</> : null}
      </p>
      <button type="button" onClick={simular} className={`${botaoPrimario} mt-3`}>Sortear 1000 salas</button>
    </div>
  )
}
