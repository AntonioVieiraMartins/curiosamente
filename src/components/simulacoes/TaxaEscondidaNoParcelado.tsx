import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { acumula, brl, pct, taxaImplicita } from './financas'

// Quanto juro está escondido num parcelamento? Descobre a taxa mensal que faz as parcelas "pagarem" o valor financiado
export default function TaxaEscondidaNoParcelado() {
  const [avista, setAvista] = useState(1000)
  const [entrada, setEntrada] = useState(400)
  const [n, setN] = useState(1)
  const [parcela, setParcela] = useState(660)
  const financiado = Math.max(avista - entrada, 0)
  const total = entrada + n * parcela
  const i = financiado > 0 ? taxaImplicita(financiado, parcela, n) : 0

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto juro há no parcelado?</p>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Preço à vista (R$)" valor={avista} min={500} max={5000} passo={100} aoMudar={setAvista} />
        <Deslizante rotulo="Entrada (R$)" valor={Math.min(entrada, avista)} min={0} max={avista} passo={50} aoMudar={setEntrada} />
        <Deslizante rotulo="Número de parcelas" valor={n} min={1} max={12} aoMudar={setN} />
        <Deslizante rotulo="Valor de cada parcela (R$)" valor={parcela} min={50} max={3000} passo={10} aoMudar={setParcela} />
      </div>
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        <li>Você financia {brl(financiado)} (preço à vista menos a entrada).</li>
        <li>Total pago no parcelado: {brl(entrada)} + {n} × {brl(parcela)} = <strong>{brl(total)}</strong>.</li>
        <li>
          {parcela * n <= financiado
            ? 'As parcelas somam menos que o valor financiado: não há juros (talvez um desconto).'
            : `Taxa escondida: cerca de ${pct(i, 2)} ao mês, o que dá ${pct(acumula(i, 12), 1)} ao ano.`}
        </li>
        <li>Parcelas pagas no fim de cada mês, a primeira daqui a 30 dias.</li>
      </ul>
    </div>
  )
}
