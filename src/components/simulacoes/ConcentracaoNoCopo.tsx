import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Três jeitos de dizer a mesma concentração de sal (NaCl, 58,5 g/mol). Densidade da solução aproximada por 1 g/mL.
export default function ConcentracaoNoCopo() {
  const [sal, setSal] = useState(9)
  const [volume, setVolume] = useState(1000)
  const gL = sal / (volume / 1000)
  const molL = gL / 58.5
  const pct = (sal / volume) * 100 // massa da solução ≈ volume × 1 g/mL
  const fmt = (v: number, d = 2) => v.toLocaleString('pt-BR', { maximumFractionDigits: d })
  const soro = Math.abs(gL - 9) < 0.5
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Sal na água: três jeitos de medir a concentração</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Sal (g)" valor={sal} min={1} max={60} aoMudar={setSal} />
        <Deslizante rotulo="Volume da solução (mL)" valor={volume} min={100} max={2000} passo={100} aoMudar={setVolume} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Comum</p><p className="font-serif text-xl">{fmt(gL, 1)} g/L</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Em mol</p><p className="font-serif text-xl">{fmt(molL, 3)} mol/L</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Em massa</p><p className="font-serif text-xl">{fmt(pct, 2)}%</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {sal} g de sal em {volume} mL de solução. g/L: divida a massa pelo volume em litros. mol/L: divida também pela massa molar do NaCl (58,5 g/mol). Porcentagem em massa: massa do sal dividida pela massa da solução (considerando cerca de 1 g por mL).{' '}
        {soro ? <strong>Essa é a concentração do soro fisiológico: 9 g/L, ou 0,9%.</strong> : 'Tente chegar a 9 g de sal em 1.000 mL: é o soro fisiológico.'}
      </p>
    </div>
  )
}
