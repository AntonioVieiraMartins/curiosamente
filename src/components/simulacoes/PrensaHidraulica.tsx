import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Princípio de Pascal: a pressão é a mesma nos dois êmbolos, então F1/A1 = F2/A2
export default function PrensaHidraulica() {
  const [A2, setA2] = useState(20) // cm², êmbolo grande
  const [F1, setF1] = useState(50) // N
  const A1 = 2 // cm², êmbolo pequeno
  const razao = A2 / A1
  const F2 = F1 * razao
  const p = F1 / (A1 / 10000)
  const d1 = 10 // cm que o êmbolo pequeno desce
  const d2 = d1 / razao
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Prensa hidráulica (êmbolo pequeno de 2 cm²)</p>
      <svg viewBox="0 0 290 100" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Prensa com dois êmbolos de áreas diferentes">
        <rect x={20} y={60} width={250} height={26} fill="var(--color-azul)" fillOpacity="0.3" />
        <rect x={50} y={30 + d1 * 0.5} width={12} height={30} fill="var(--color-texto)" fillOpacity="0.6" />
        <rect x={50 - 6} y={26 + d1 * 0.5} width={24} height={4} fill="var(--color-coral)" />
        <rect x={200 - Math.min(razao, 12) * 3} y={60 - d2 * 0.5 - 4} width={Math.min(razao, 12) * 6 + 12} height={4} fill="var(--color-coral)" />
        <text x={30} y={18} fontSize="8" fill="var(--color-suave)">F1 = {F1} N</text>
        <text x={190} y={18} fontSize="8" fill="var(--color-suave)">F2 = {br(F2, 0)} N</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Área do êmbolo grande: ${A2} cm²`} valor={A2} min={2} max={100} passo={2} cor="azul" aoMudar={setA2} />
        <Controle rotulo={`Força no êmbolo pequeno: ${F1} N`} valor={F1} min={10} max={200} passo={10} cor="coral" aoMudar={setF1} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A pressão é a mesma nos dois lados: {br(p / 1000, 0)} kPa. Então F2 = F1 × (A2 ÷ A1) = {F1} × {br(razao, 0)} = <strong>{br(F2, 0)} N</strong>. A força multiplica, mas o êmbolo grande sobe só {br(d2, 1)} cm quando o pequeno desce {d1} cm: o que se ganha em força, se perde em distância (a energia se conserva).
      </p>
    </div>
  )
}
