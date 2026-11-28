import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Curvas ilustrativas de anticorpos: a 1ª resposta demora ~10 dias e é baixa; a 2ª começa em ~3 dias e sobe muito mais.
const W = 320
const H = 150
const DIAS = 80
const resposta = (d: number, inicio: number, atraso: number, altura: number, largura: number) => {
  const t = d - inicio - atraso
  if (t <= 0) return 0
  return altura * (t / largura) * Math.exp(1 - t / largura)
}

export default function MemoriaImunologica() {
  const [segunda, setSegunda] = useState(40)
  const nivel = (d: number) => resposta(d, 0, 4, 1, 8) + resposta(d, segunda, 1, 6, 5)
  const pts = Array.from({ length: DIAS + 1 }, (_, d) => `${20 + (d / DIAS) * (W - 30)},${H - 15 - (nivel(d) / 6.5) * (H - 30)}`).join(' ')
  const pico1 = 12
  const pico2 = segunda + 6
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Anticorpos no sangue: primeiro e segundo encontro</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-auto w-full" role="img" aria-label="Gráfico da quantidade de anticorpos ao longo dos dias">
        <line x1={20} y1={H - 15} x2={W - 10} y2={H - 15} stroke="var(--color-borda)" />
        <line x1={20} y1={10} x2={20} y2={H - 15} stroke="var(--color-borda)" />
        <polyline points={pts} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        <line x1={20} y1={10} x2={20} y2={H - 15} stroke="var(--color-coral)" strokeDasharray="3 3" />
        <line x1={20 + (segunda / DIAS) * (W - 30)} y1={10} x2={20 + (segunda / DIAS) * (W - 30)} y2={H - 15} stroke="var(--color-coral)" strokeDasharray="3 3" />
        <text x={24} y={22} fontSize={10} fill="var(--color-suave)">1º contato</text>
        <text x={24 + (segunda / DIAS) * (W - 30)} y={22} fontSize={10} fill="var(--color-suave)">2º contato</text>
        <text x={W - 12} y={H - 3} fontSize={10} textAnchor="end" fill="var(--color-suave)">dias</text>
      </svg>
      <Deslizante rotulo="Dia do segundo contato com o mesmo micróbio" valor={segunda} min={20} max={70} passo={5} aoMudar={setSegunda} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        No 1º contato, os anticorpos só aparecem depois de uns 5 dias e o pico vem perto do <strong>dia {pico1}</strong>: é o tempo em que a pessoa fica doente. No 2º contato (dia {segunda}), as células de memória reagem em poucos dias: o pico vem perto do <strong>dia {pico2}</strong> e é cerca de <strong>6 vezes maior</strong>. O micróbio é vencido antes de causar doença. A vacina é um "1º contato" sem a doença. Curvas ilustrativas.
      </p>
    </div>
  )
}
