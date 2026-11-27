import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// 2ª lei: a = F ÷ m. Um carrinho empurrado por uma força constante, sem atrito.
export default function ForcaMassaAceleracao() {
  const [F, setF] = useState(20)
  const [m, setM] = useState(10)
  const a = F / m
  const t = 3
  const d = (a * t * t) / 2
  const v = a * t
  const X = (x: number) => 14 + Math.min(x, 90) * 2.6
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Força, massa e aceleração</p>
      <svg viewBox="0 0 290 80" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Carrinho empurrado">
        <line x1={8} y1={62} x2={282} y2={62} stroke="var(--color-texto)" strokeOpacity="0.4" />
        <rect x={X(0)} y={62 - 14 - m / 3} width={24 + m / 2} height={14 + m / 3} rx={4} fill="var(--color-azul)" fillOpacity="0.45" />
        <line x1={X(0) - 4 - F / 2} y1={50} x2={X(0) - 2} y2={50} stroke="var(--color-coral)" strokeWidth="3" />
        <rect x={X(d)} y={62 - 14 - m / 3} width={24 + m / 2} height={14 + m / 3} rx={4} fill="var(--color-verde)" fillOpacity="0.55" />
        <text x={8} y={76} fontSize="8" fill="var(--color-suave)">azul: início · verde: depois de 3 s</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Força: ${F} N`} valor={F} min={5} max={60} passo={5} cor="coral" aoMudar={setF} />
        <Controle rotulo={`Massa: ${m} kg`} valor={m} min={5} max={40} passo={5} cor="azul" aoMudar={setM} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        a = F ÷ m = {F} ÷ {m} = <strong>{br(a, 2)} m/s²</strong>. Em 3 s, a velocidade chega a {br(v)} m/s e o carrinho anda {br(d)} m. Dobrar a força dobra a aceleração; dobrar a massa a divide por dois.
      </p>
    </div>
  )
}
