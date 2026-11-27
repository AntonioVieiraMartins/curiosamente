import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { brl, parcelaPrice } from './financas'

// Prazo mais longo = parcela menor, mas total pago bem maior (carro de R$ 40.000 financiado no Price)
export default function QuantoCustaOPrazo() {
  const [taxa, setTaxa] = useState(1.5)
  const [n, setN] = useState(48)
  const valor = 40000
  const i = taxa / 100
  const p = parcelaPrice(valor, i, n)
  const total = p * n
  const prazos = [12, 24, 36, 48, 60, 72]

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Financiar R$ 40.000 em prazos diferentes</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Juros (% ao mês)" valor={taxa} min={0.5} max={3} passo={0.1} aoMudar={setTaxa} />
        <Deslizante rotulo="Prazo (meses)" valor={n} min={12} max={72} passo={6} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Em {n} meses: parcela de <strong>{brl(p)}</strong>, total de <strong>{brl(total)}</strong>, ou seja, <strong>{brl(total - valor)}</strong> só de juros ({((total / valor - 1) * 100).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}% a mais que o valor financiado).
      </p>
      <div className="mt-3 overflow-x-auto rounded-2xl bg-fundo p-2">
        <table className="w-full text-right text-xs sm:text-sm" aria-label="Comparação de prazos">
          <thead>
            <tr className="text-suave">
              <th className="p-1 text-left font-semibold">Prazo</th>
              <th className="p-1 font-semibold">Parcela</th>
              <th className="p-1 font-semibold">Total pago</th>
            </tr>
          </thead>
          <tbody>
            {prazos.map((k) => (
              <tr key={k} className={k === n ? 'font-semibold text-azul' : ''}>
                <td className="p-1 text-left">{k} meses</td>
                <td className="p-1">{brl(parcelaPrice(valor, i, k))}</td>
                <td className="p-1">{brl(parcelaPrice(valor, i, k) * k)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
