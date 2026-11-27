import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Princípio multiplicativo: camisas × calças × sapatos
export default function MontaOutfit() {
  const [cam, setCam] = useState(3)
  const [cal, setCal] = useState(2)
  const [sap, setSap] = useState(1)
  const [i, setI] = useState(0)
  const total = cam * cal * sap
  const ordem = i % total
  const iCam = Math.floor(ordem / (cal * sap))
  const iCal = Math.floor(ordem / sap) % cal
  const iSap = ordem % sap
  const cores = ['var(--color-azul)', 'var(--color-coral)', 'var(--color-verde)', 'var(--color-amarelo)', 'var(--color-suave)']
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantas roupas diferentes?</p>
      <Deslizante rotulo="Camisas" valor={cam} min={1} max={5} passo={1} aoMudar={(v) => { setCam(v); setI(0) }} />
      <Deslizante rotulo="Calças" valor={cal} min={1} max={4} passo={1} aoMudar={(v) => { setCal(v); setI(0) }} />
      <Deslizante rotulo="Pares de sapato" valor={sap} min={1} max={3} passo={1} aoMudar={(v) => { setSap(v); setI(0) }} />
      <svg viewBox="0 0 300 80" className="mt-3 w-full" role="img" aria-label={`Combinação: camisa ${iCam + 1}, calça ${iCal + 1}, sapato ${iSap + 1}`}>
        <rect x={40} y={15} width={60} height={50} rx={8} fill={cores[iCam]} opacity={0.8} />
        <rect x={120} y={15} width={60} height={50} rx={8} fill={cores[iCal + 1]} opacity={0.8} />
        <rect x={200} y={15} width={60} height={50} rx={8} fill={cores[(iSap + 2) % 5]} opacity={0.8} />
        <text x={70} y={45} textAnchor="middle" fontSize="12" fill="var(--color-superficie)">Camisa {iCam + 1}</text>
        <text x={150} y={45} textAnchor="middle" fontSize="12" fill="var(--color-superficie)">Calça {iCal + 1}</text>
        <text x={230} y={45} textAnchor="middle" fontSize="12" fill="var(--color-superficie)">Sapato {iSap + 1}</text>
      </svg>
      <button type="button" className="mt-2 min-h-[44px] rounded-full border border-borda px-4 text-[15px] font-semibold text-suave" onClick={() => setI(i + 1)}>
        Próxima combinação ({ordem + 1} de {total})
      </button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {cam} camisas × {cal} calças{sap > 1 ? ` × ${sap} sapatos` : ''} = <strong>{total} combinações</strong>.
      </p>
    </div>
  )
}
