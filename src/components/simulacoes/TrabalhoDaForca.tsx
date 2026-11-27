import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Trabalho de uma força constante: W = F · d · cos θ (θ é o ângulo entre a força e o deslocamento)
export default function TrabalhoDaForca() {
  const [F, setF] = useState(50)
  const [d, setD] = useState(4)
  const [ang, setAng] = useState(0)
  const W = F * d * Math.cos((ang * Math.PI) / 180)
  const rad = (ang * Math.PI) / 180
  const bx = 60 + d * 30
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Trabalho de uma força</p>
      <svg viewBox="0 0 290 90" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Bloco puxado por uma força inclinada">
        <line x1={10} y1={70} x2={280} y2={70} stroke="var(--color-texto)" strokeOpacity="0.4" />
        <rect x={60} y={50} width={30} height={20} rx={3} fill="var(--color-azul)" fillOpacity="0.3" strokeDasharray="3 2" stroke="var(--color-azul)" />
        <rect x={bx} y={50} width={30} height={20} rx={3} fill="var(--color-azul)" fillOpacity="0.6" />
        <line x1={bx + 15} y1={60} x2={bx + 15 + Math.cos(rad) * F * 0.7} y2={60 - Math.sin(rad) * F * 0.7} stroke="var(--color-coral)" strokeWidth="3" />
        <line x1={75} y1={80} x2={bx + 15} y2={80} stroke="var(--color-verde)" strokeWidth="2" />
        <text x={75} y={88} fontSize="8" fill="var(--color-suave)">deslocamento {d} m</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Controle rotulo={`Força: ${F} N`} valor={F} min={10} max={100} passo={10} cor="coral" aoMudar={setF} />
        <Controle rotulo={`Distância: ${d} m`} valor={d} min={1} max={6} passo={1} cor="verde" aoMudar={setD} />
        <Controle rotulo={`Ângulo: ${ang}°`} valor={ang} min={0} max={90} passo={10} cor="azul" aoMudar={setAng} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        W = F × d × cos θ = {F} × {d} × {br(Math.cos(rad), 2)} = <strong>{br(W, 0)} J</strong>.{' '}
        {ang === 90 ? 'Com a força perpendicular ao movimento, o trabalho é zero: ela não ajuda nem atrapalha o deslocamento.' : 'Só a parte da força que aponta no sentido do movimento realiza trabalho.'}
      </p>
    </div>
  )
}
