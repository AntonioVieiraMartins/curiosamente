import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { brl, parcelaPrice } from './financas'

// Pagar um valor extra no meio do financiamento (Price, mantendo a parcela): o prazo encurta e os juros caem
function simula(valor: number, i: number, n: number, extra: number, mesExtra: number) {
  const p = parcelaPrice(valor, i, n)
  let saldo = valor
  let juros = 0
  let mes = 0
  while (saldo > 0.005 && mes < 1000) {
    mes += 1
    const j = saldo * i
    juros += j
    saldo = saldo + j - Math.min(p, saldo + j)
    if (mes === mesExtra && saldo > 0) saldo = Math.max(saldo - extra, 0)
  }
  return { meses: mes, juros }
}

export default function AmortizacaoExtra() {
  const [valor] = useState(60000)
  const [taxa, setTaxa] = useState(1)
  const [n] = useState(60)
  const [extra, setExtra] = useState(10000)
  const [mesExtra, setMesExtra] = useState(12)
  const i = taxa / 100
  const base = simula(valor, i, n, 0, 0)
  const com = simula(valor, i, n, extra, mesExtra)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pagar um extra no meio do caminho (R$ 60.000 em 60 meses, Price)</p>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Juros (% ao mês)" valor={taxa} min={0.5} max={2.5} passo={0.1} aoMudar={setTaxa} />
        <Deslizante rotulo="Pagamento extra (R$)" valor={extra} min={0} max={30000} passo={1000} aoMudar={setExtra} />
        <Deslizante rotulo="Pago no mês" valor={mesExtra} min={1} max={48} aoMudar={setMesExtra} />
      </div>
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        <li>Sem extra: {base.meses} meses e {brl(base.juros)} de juros.</li>
        <li>Com o extra de {brl(extra)} no mês {mesExtra}: {com.meses} meses e {brl(com.juros)} de juros.</li>
        <li>
          Economia: <strong>{base.meses - com.meses} meses</strong> a menos e <strong>{brl(base.juros - com.juros)}</strong> de juros a menos.
        </li>
        <li className="text-suave">Quanto mais cedo o extra entra, maior a economia, porque ele para de render juros por mais tempo.</li>
      </ul>
    </div>
  )
}
