import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Teorema trabalho–energia cinética: o trabalho da resultante vira variação de energia cinética
export default function TrabalhoViraVelocidade() {
  const [F, setF] = useState(40)
  const [d, setD] = useState(5)
  const [m, setM] = useState(10)
  const W = F * d
  const v = Math.sqrt((2 * W) / m)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Trabalho vira energia cinética (parte do repouso, sem atrito)</p>
      <svg viewBox="0 0 290 60" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Barras do trabalho e da energia cinética">
        <rect x={20} y={10} width={Math.min(W / 3, 250)} height={14} rx={3} fill="var(--color-azul)" />
        <rect x={20} y={32} width={Math.min(W / 3, 250)} height={14} rx={3} fill="var(--color-coral)" />
        <text x={24} y={21} fontSize="8" fill="white">trabalho = {br(W, 0)} J</text>
        <text x={24} y={43} fontSize="8" fill="white">energia cinética = {br(W, 0)} J</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Controle rotulo={`Força: ${F} N`} valor={F} min={10} max={100} passo={10} cor="coral" aoMudar={setF} />
        <Controle rotulo={`Distância: ${d} m`} valor={d} min={1} max={10} passo={1} cor="verde" aoMudar={setD} />
        <Controle rotulo={`Massa: ${m} kg`} valor={m} min={2} max={40} passo={2} cor="azul" aoMudar={setM} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        W = {F} × {d} = {br(W, 0)} J. Esse trabalho vira energia cinética: ½ × {m} × v² = {br(W, 0)}, então v = <strong>{br(v, 1)} m/s</strong>. Mais trabalho, mais velocidade; mais massa, menos velocidade com o mesmo trabalho.
      </p>
    </div>
  )
}
