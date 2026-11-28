import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Diagrama de energia: reagentes, o "morro" da energia de ativação e os produtos. ΔH = produtos − reagentes.
export default function DiagramaDeEnergia() {
  const [prod, setProd] = useState(-60)
  const [ativ, setAtiv] = useState(80)
  const reag = 0
  const topo = Math.max(reag, prod) + ativ
  const Y = (e: number) => 112 - ((e + 105) / 340) * 100
  const caminho = `M20 ${Y(reag)} L90 ${Y(reag)} C 130 ${Y(reag)}, 130 ${Y(topo)}, 150 ${Y(topo)} C 170 ${Y(topo)}, 170 ${Y(prod)}, 210 ${Y(prod)} L280 ${Y(prod)}`
  const exo = prod < reag
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O caminho de energia de uma reação</p>
      <svg viewBox="0 0 300 120" className="mt-3 h-auto w-full" role="img" aria-label={`Diagrama com variação de entalpia de ${prod} kJ`}>
        <path d={caminho} fill="none" stroke="var(--color-texto)" strokeWidth={2.5} />
        <line x1={240} y1={Y(reag)} x2={240} y2={Y(prod)} stroke={exo ? 'var(--color-coral)' : 'var(--color-azul)'} strokeWidth={2} />
        <line x1={150} y1={Y(Math.max(reag, prod))} x2={150} y2={Y(topo)} stroke="var(--color-amarelo-escuro)" strokeDasharray="3 3" />
        <text x={24} y={Y(reag) - 5} fontSize={10} fill="var(--color-suave)">reagentes</text>
        <text x={276} y={Y(prod) - 5} fontSize={10} textAnchor="end" fill="var(--color-suave)">produtos</text>
        <text x={246} y={(Y(reag) + Y(prod)) / 2} fontSize={10} fill={exo ? 'var(--color-coral)' : 'var(--color-azul)'}>ΔH</text>
        <text x={155} y={Y(topo) + 12} fontSize={10} fill="var(--color-amarelo-escuro)">ativação</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Energia dos produtos (kJ, reagentes = 0)" valor={prod} min={-100} max={100} passo={10} aoMudar={setProd} />
        <Deslizante rotulo="Energia de ativação (kJ)" valor={ativ} min={10} max={120} passo={10} aoMudar={setAtiv} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        ΔH = {prod} − 0 = <strong>{prod > 0 ? '+' : ''}{prod} kJ</strong>: reação <strong>{prod < 0 ? 'exotérmica' : prod > 0 ? 'endotérmica' : 'sem variação de energia'}</strong>. {prod < 0 ? 'Os produtos ficam "mais embaixo": a diferença sai como calor.' : prod > 0 ? 'Os produtos ficam "mais em cima": a reação precisa receber calor.' : ''} O morro é a energia de ativação: mesmo uma reação exotérmica precisa de um empurrão para começar, como o fósforo que acende o fogão.
      </p>
    </div>
  )
}
