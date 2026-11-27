import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Controle de qualidade: a peça passa se |medida − nominal| ≤ tolerância
export default function ToleranciaDaPeca() {
  const [nominal, setNominal] = useState(50)
  const [tol, setTol] = useState(0.5)
  const [medida, setMedida] = useState(50.3)
  const erro = Math.abs(medida - nominal)
  const passa = erro <= tol + 1e-9
  const X = (v: number) => 20 + ((v - (nominal - 2)) / 4) * 260

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Tolerância de uma peça (mm)</p>
      <svg viewBox="0 0 300 80" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Medida ${br(medida, 2)} mm, ${passa ? 'dentro' : 'fora'} da tolerância`}>
        <rect x={X(nominal - tol)} y={26} width={X(nominal + tol) - X(nominal - tol)} height={24} fill="var(--color-verde)" fillOpacity="0.45" />
        <line x1={20} y1={38} x2={280} y2={38} stroke="var(--color-texto)" strokeWidth="1.5" />
        <line x1={X(nominal)} y1={20} x2={X(nominal)} y2={56} stroke="var(--color-azul)" strokeWidth="2" />
        <circle cx={X(medida)} cy={38} r="7" fill={passa ? 'var(--color-verde)' : 'var(--color-coral)'} stroke="var(--color-texto)" strokeWidth="1" />
        <text x={X(nominal)} y={70} textAnchor="middle" fontSize="9" fill="var(--color-azul)">{br(nominal, 1)}</text>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Medida certa (mm)" valor={nominal} min={20} max={80} aoMudar={setNominal} />
        <Deslizante rotulo="Tolerância ± (mm)" valor={tol} min={0.1} max={1.5} passo={0.1} aoMudar={setTol} />
        <Deslizante rotulo="Medida da peça (mm)" valor={medida} min={nominal - 2} max={nominal + 2} passo={0.1} aoMudar={setMedida} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        |{br(medida, 1)} − {br(nominal, 1)}| = {br(erro, 1)} mm. Tolerância: {br(tol, 1)} mm. Peça <strong>{passa ? 'aprovada' : 'reprovada'}</strong>
        {passa ? '.' : `, passou ${br(erro - tol, 1)} mm do limite.`}
      </p>
    </div>
  )
}
