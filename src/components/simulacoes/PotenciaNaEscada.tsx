import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Potência: P = trabalho ÷ tempo. Subir uma escada devagar ou depressa realiza o mesmo trabalho, com potências diferentes.
export default function PotenciaNaEscada() {
  const [m, setM] = useState(60)
  const [h, setH] = useState(3)
  const [t, setT] = useState(6)
  const W = m * 10 * h
  const P = W / t
  const lampadas = P / 10
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Potência: trabalho ÷ tempo</p>
      <svg viewBox="0 0 290 80" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Escada com altura e tempo de subida">
        <polyline points={`20,70 ${20 + 40},70 ${20 + 40},${70 - h * 4} ${20 + 80},${70 - h * 4}`} fill="none" stroke="var(--color-texto)" strokeOpacity="0.5" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={20 + i * 12} y={70 - ((i + 1) / 12) * h * 8} width={12} height={((i + 1) / 12) * h * 8} fill="var(--color-borda)" />
        ))}
        <text x={160} y={30} fontSize="9" fill="var(--color-suave)">trabalho = m · g · h = {br(W, 0)} J</text>
        <text x={160} y={46} fontSize="9" fill="var(--color-suave)">tempo = {t} s</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Controle rotulo={`Massa: ${m} kg`} valor={m} min={30} max={100} passo={5} cor="azul" aoMudar={setM} />
        <Controle rotulo={`Altura: ${h} m`} valor={h} min={1} max={6} passo={1} cor="verde" aoMudar={setH} />
        <Controle rotulo={`Tempo: ${t} s`} valor={t} min={2} max={20} passo={1} cor="coral" aoMudar={setT} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Potência = {br(W, 0)} ÷ {t} = <strong>{br(P, 0)} W</strong>, a mesma potência de umas {br(lampadas, 0)} lâmpadas de 10 W acesas. Subir mais depressa não gasta mais trabalho: aumenta a potência.
      </p>
    </div>
  )
}
