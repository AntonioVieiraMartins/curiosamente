import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { acumula, pct } from './financas'

// 1% ao mês não é 12% ao ano: a taxa anual equivalente é (1 + i)^12 − 1
export default function TaxaMensalEAnual() {
  const [taxa, setTaxa] = useState(2)
  const i = taxa / 100
  const ingenua = i * 12
  const certa = acumula(i, 12)
  const topo = Math.max(certa, ingenua, 0.01)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Taxa mensal e taxa anual equivalente</p>
      <svg viewBox="0 0 300 100" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Duas barras: taxa anual ingênua (12 vezes a mensal) e taxa anual equivalente">
        <rect x={20} y={14} width={(ingenua / topo) * 250} height={26} fill="var(--color-azul)" fillOpacity="0.6" />
        <text x={24} y={31} fontSize="11" fill="var(--color-texto)">12 × taxa mensal: {pct(ingenua, 1)}</text>
        <rect x={20} y={54} width={(certa / topo) * 250} height={26} fill="var(--color-coral)" fillOpacity="0.7" />
        <text x={24} y={71} fontSize="11" fill="var(--color-texto)">Equivalente de verdade: {pct(certa, 1)}</text>
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Taxa (% ao mês)" valor={taxa} min={1} max={15} aoMudar={setTaxa} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {taxa}% ao mês durante 12 meses multiplica por (1 + {taxa / 100})¹² = {Math.pow(1 + i, 12).toLocaleString('pt-BR', { maximumFractionDigits: 3 })}. Taxa anual equivalente: <strong>{pct(certa, 1)}</strong>, e não {pct(ingenua, 0)}. Em 3 meses: {pct(acumula(i, 3), 2)}.
      </p>
    </div>
  )
}
