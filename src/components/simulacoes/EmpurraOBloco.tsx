import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Atrito estático e cinético: o bloco só sai do lugar quando a força passa do máximo do atrito estático
export default function EmpurraOBloco() {
  const [F, setF] = useState(20)
  const m = 10
  const N = m * 10
  const mue = 0.5
  const muc = 0.4
  const feMax = mue * N // 50 N
  const fc = muc * N // 40 N
  const move = F > feMax
  const fatrito = move ? fc : F
  const a = move ? (F - fc) / m : 0
  const gx = (f: number) => 20 + (f / 100) * 250
  const gy = (f: number) => 100 - (f / 60) * 85
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Bloco de 10 kg no chão (atrito estático e cinético)</p>
      <svg viewBox="0 0 290 115" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Gráfico do atrito em função da força aplicada">
        <line x1={20} y1={100} x2={275} y2={100} stroke="var(--color-texto)" strokeOpacity="0.5" />
        <line x1={20} y1={10} x2={20} y2={100} stroke="var(--color-texto)" strokeOpacity="0.5" />
        <polyline points={`${gx(0)},${gy(0)} ${gx(feMax)},${gy(feMax)} ${gx(feMax)},${gy(fc)} ${gx(100)},${gy(fc)}`} fill="none" stroke="var(--color-azul)" strokeWidth="2.5" />
        <circle cx={gx(F)} cy={gy(fatrito)} r={5} fill="var(--color-coral)" stroke="white" strokeWidth="1.5" />
        <text x={275} y={111} fontSize="8" textAnchor="end" fill="var(--color-suave)">força aplicada (N) →</text>
        <text x={24} y={14} fontSize="8" fill="var(--color-suave)">atrito (N)</text>
      </svg>
      <div className="mt-3">
        <Controle rotulo={`Força aplicada: ${F} N`} valor={F} min={0} max={100} passo={5} cor="coral" aoMudar={setF} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {move
          ? `O bloco escorrega: atrito cinético = 0,4 × 100 = ${fc} N. Resultante = ${F} − ${fc} = ${F - fc} N, então a = ${br(a)} m/s².`
          : `O bloco fica parado: o atrito estático cresce junto com o empurrão (${F} N) e cancela a força. O máximo dele é 0,5 × 100 = ${feMax} N.`}
      </p>
    </div>
  )
}
