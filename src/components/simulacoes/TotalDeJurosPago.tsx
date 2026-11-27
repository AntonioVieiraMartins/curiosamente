import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { brl, parcelaPrice } from './financas'

// Quanto se paga de juros no total: SAC costuma pagar menos que o Price, mas começa com parcela maior
export default function TotalDeJurosPago() {
  const [valor, setValor] = useState(100000)
  const [taxa, setTaxa] = useState(1)
  const [n, setN] = useState(120)
  const i = taxa / 100
  const jurosPrice = parcelaPrice(valor, i, n) * n - valor
  const jurosSac = (i * valor * (n + 1)) / 2
  const topo = Math.max(jurosPrice, jurosSac, 1)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Total de juros no fim do financiamento</p>
      <svg viewBox="0 0 300 100" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Duas barras com o total de juros pagos no Price e no SAC">
        <rect x={20} y={14} width={(jurosPrice / topo) * 255} height={28} fill="var(--color-azul)" fillOpacity="0.6" />
        <text x={24} y={32} fontSize="11" fill="var(--color-texto)">Price: {brl(jurosPrice)}</text>
        <rect x={20} y={56} width={(jurosSac / topo) * 255} height={28} fill="var(--color-coral)" fillOpacity="0.7" />
        <text x={24} y={74} fontSize="11" fill="var(--color-texto)">SAC: {brl(jurosSac)}</text>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Valor (R$)" valor={valor} min={20000} max={500000} passo={10000} aoMudar={setValor} />
        <Deslizante rotulo="Juros (% ao mês)" valor={taxa} min={0.5} max={2.5} passo={0.1} aoMudar={setTaxa} />
        <Deslizante rotulo="Prazo (meses)" valor={n} min={12} max={240} passo={12} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O SAC paga <strong>{brl(jurosPrice - jurosSac)}</strong> a menos de juros. Em troca, a primeira parcela do SAC é maior: o dinheiro sai mais cedo, mas a dívida cai mais rápido.
      </p>
    </div>
  )
}
