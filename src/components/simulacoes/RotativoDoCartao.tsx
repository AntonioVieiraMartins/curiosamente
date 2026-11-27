import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { brl } from './financas'

// Dívida do cartão: todo mês os juros entram na dívida, e só o que passa deles a faz diminuir
export default function RotativoDoCartao() {
  const [divida, setDivida] = useState(1000)
  const [taxa, setTaxa] = useState(12)
  const [paga, setPaga] = useState(200)
  const i = taxa / 100
  const saldos: number[] = [divida]
  let s = divida
  let totalPago = 0
  let meses = 0
  while (meses < 24 && s > 0.005) {
    s = s * (1 + i)
    const pagamento = Math.min(paga, s)
    s -= pagamento
    totalPago += pagamento
    meses += 1
    saldos.push(s)
  }
  const quitou = s <= 0.005
  const topo = Math.max(...saldos, 1)
  const larg = 280 / saldos.length

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A bola de neve do rotativo</p>
      <svg viewBox="0 0 300 150" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Barras do saldo devedor mês a mês">
        {saldos.map((v, k) => (
          <rect key={k} x={14 + k * larg} y={130 - (v / topo) * 110} width={Math.max(larg - 2, 1)} height={(v / topo) * 110} fill={v > divida ? 'var(--color-coral)' : 'var(--color-azul)'} fillOpacity="0.7" />
        ))}
        <line x1={10} y1={130} x2={295} y2={130} stroke="var(--color-texto)" strokeOpacity="0.6" />
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Dívida inicial (R$)" valor={divida} min={200} max={5000} passo={100} aoMudar={setDivida} />
        <Deslizante rotulo="Juros (% ao mês)" valor={taxa} min={2} max={15} aoMudar={setTaxa} />
        <Deslizante rotulo="Pagamento mensal (R$)" valor={paga} min={0} max={1000} passo={10} aoMudar={setPaga} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {quitou
          ? `Dívida quitada em ${meses} meses. Você pagou ${brl(totalPago)} no total, ou seja, ${brl(totalPago - divida)} só de juros.`
          : paga <= divida * i
            ? `Os juros do primeiro mês (${brl(divida * i)}) são maiores que o pagamento: a dívida só cresce. Depois de ${meses} meses ela está em ${brl(s)}.`
            : `Em ${meses} meses a dívida caiu para ${brl(s)}, e você já pagou ${brl(totalPago)}.`}
      </p>
    </div>
  )
}
