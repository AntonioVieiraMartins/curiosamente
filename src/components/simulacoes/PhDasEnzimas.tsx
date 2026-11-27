import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Curvas em forma de sino, só para ilustrar que cada enzima tem um pH preferido (pepsina ~2, amilase salivar ~6,8, tripsina ~8)
const enzimas = [
  { nome: 'Pepsina (estômago)', otimo: 2, cor: 'var(--color-coral)' },
  { nome: 'Amilase (boca)', otimo: 6.8, cor: 'var(--color-amarelo)' },
  { nome: 'Tripsina (intestino)', otimo: 8, cor: 'var(--color-verde)' },
]
const atividade = (ph: number, otimo: number) => Math.exp(-Math.pow((ph - otimo) / 1.3, 2))
const X = (ph: number) => 20 + ((ph - 1) / 8) * 260

export default function PhDasEnzimas() {
  const [ph, setPh] = useState(2)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Cada enzima tem seu pH favorito</p>
      <svg viewBox="0 0 300 130" className="mt-3 w-full" role="img" aria-label="Curvas de atividade de três enzimas conforme o pH">
        <line x1={20} y1={100} x2={280} y2={100} stroke="var(--color-borda)" />
        {enzimas.map((e) => {
          const pontos = Array.from({ length: 81 }, (_, k) => 1 + k * 0.1).map((p) => `${X(p)},${100 - atividade(p, e.otimo) * 80}`).join(' ')
          return <polyline key={e.nome} points={pontos} fill="none" stroke={e.cor} strokeWidth={2.5} />
        })}
        <line x1={X(ph)} y1={14} x2={X(ph)} y2={100} stroke="var(--color-texto)" strokeDasharray="3 3" />
        {[1, 3, 5, 7, 9].map((p) => <text key={p} x={X(p)} y={116} fontSize="10" textAnchor="middle" fill="var(--color-suave)">{p}</text>)}
        <text x={150} y={128} fontSize="10" textAnchor="middle" fill="var(--color-suave)">pH</text>
      </svg>
      <Deslizante rotulo="pH do ambiente" valor={ph} min={1} max={9} passo={0.5} aoMudar={setPh} />
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        {enzimas.map((e) => (
          <li key={e.nome}><strong>{e.nome}:</strong> {Math.round(atividade(ph, e.otimo) * 100)}% da atividade máxima</li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-suave">Curvas ilustrativas. O estômago tem pH por volta de 1,5 a 3,5; o intestino, perto de 7 a 8.</p>
    </div>
  )
}
