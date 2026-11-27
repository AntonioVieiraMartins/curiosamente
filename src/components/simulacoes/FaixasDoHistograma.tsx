import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Mesmos 40 dados, faixas de larguras diferentes: o histograma muda de cara
const idades = [12, 13, 13, 14, 15, 15, 16, 16, 16, 17, 18, 18, 19, 20, 21, 22, 22, 23, 24, 25, 25, 26, 27, 28, 29, 30, 31, 33, 34, 35, 37, 38, 40, 42, 45, 48, 52, 55, 60, 66]

export default function FaixasDoHistograma() {
  const [larg, setLarg] = useState(10)
  const inicio = 10
  const n = Math.ceil((70 - inicio) / larg)
  const cont = Array.from({ length: n }, (_, k) => idades.filter((v) => v >= inicio + k * larg && v < inicio + (k + 1) * larg).length)
  const maior = Math.max(...cont)
  const bw = 270 / n
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Idades de 40 pessoas</p>
      <svg viewBox="0 0 300 150" className="mt-3 w-full" role="img" aria-label={`Histograma com faixas de ${larg} anos`}>
        <line x1={20} y1={120} x2={295} y2={120} stroke="var(--color-suave)" />
        {cont.map((v, k) => (
          <g key={k}>
            <rect x={22 + k * bw} y={120 - (v / maior) * 95} width={bw - 2} height={(v / maior) * 95} fill="var(--color-azul)" opacity={0.75} />
            <text x={22 + k * bw + (bw - 2) / 2} y={116 - (v / maior) * 95} textAnchor="middle" fontSize="9" fill="var(--color-texto)">{v}</text>
          </g>
        ))}
        <text x={22} y={138} fontSize="10" fill="var(--color-suave)">10 anos</text>
        <text x={295} y={138} textAnchor="end" fontSize="10" fill="var(--color-suave)">70 anos</text>
      </svg>
      <Deslizante rotulo="Largura da faixa (anos)" valor={larg} min={2} max={30} passo={2} aoMudar={setLarg} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {n} faixas de {larg} anos. {larg <= 4 ? 'Faixas muito finas deixam o gráfico serrilhado.' : larg >= 24 ? 'Faixas muito largas escondem a forma dos dados.' : 'Aqui já dá para ver onde os dados se concentram: entre os mais jovens.'}
      </p>
    </div>
  )
}
