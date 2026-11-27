import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { brl, tabelaPrice, tabelaSac } from './financas'

const n2 = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// Tabela de um financiamento mês a mês: quanto da parcela é juro, quanto abate a dívida e quanto sobra a dever
export default function TabelaDoFinanciamento() {
  const [valor, setValor] = useState(12000)
  const [taxa, setTaxa] = useState(2)
  const [n, setN] = useState(12)
  const [sac, setSac] = useState(false)
  const i = taxa / 100
  const linhas = (sac ? tabelaSac : tabelaPrice)(valor, i, n)
  const mostra = linhas.slice(0, 6)
  const ultima = linhas[linhas.length - 1]

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A tabela do financiamento</p>
      <div className="mt-2 flex gap-2">
        {[false, true].map((v) => (
          <button key={String(v)} type="button" onClick={() => setSac(v)} aria-pressed={sac === v} className={`min-h-[44px] rounded-full px-4 text-sm font-semibold ${sac === v ? 'bg-azul text-white' : 'bg-fundo'}`}>
            {v ? 'SAC (amortização fixa)' : 'Price (parcela fixa)'}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Valor financiado (R$)" valor={valor} min={2000} max={50000} passo={1000} aoMudar={setValor} />
        <Deslizante rotulo="Juros (% ao mês)" valor={taxa} min={0.5} max={4} passo={0.5} aoMudar={setTaxa} />
        <Deslizante rotulo="Prazo (meses)" valor={n} min={6} max={60} passo={6} aoMudar={setN} />
      </div>
      <div className="mt-3 overflow-x-auto rounded-2xl bg-fundo p-2">
        <table className="w-full text-right text-xs sm:text-sm" aria-label="Tabela do financiamento, primeiros meses">
          <thead>
            <tr className="text-suave">
              <th className="p-1 text-left font-semibold">Mês</th>
              <th className="p-1 font-semibold">Parcela</th>
              <th className="p-1 font-semibold">Juros</th>
              <th className="p-1 font-semibold">Abate</th>
              <th className="p-1 font-semibold">Saldo</th>
            </tr>
          </thead>
          <tbody>
            {[...mostra, ...(n > 6 ? [ultima] : [])].map((l, k) => (
              <tr key={l.mes} className={k === mostra.length ? 'border-t border-borda' : ''}>
                <td className="p-1 text-left">{l.mes}</td>
                <td className="p-1">{n2(l.parcela)}</td>
                <td className="p-1 text-coral">{n2(l.juros)}</td>
                <td className="p-1 text-verde">{n2(l.amort)}</td>
                <td className="p-1">{n2(l.saldo)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="p-1 text-xs text-suave">Valores em reais. Mostra os 6 primeiros meses e o último.</p>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {sac ? `No SAC, todo mês abate ${brl(valor / n)} da dívida, e a parcela começa em ${brl(linhas[0].parcela)} e cai até ${brl(ultima.parcela)}.` : `No Price, a parcela é sempre ${brl(linhas[0].parcela)}. No início quase tudo é juro (${brl(linhas[0].juros)}), e o abatimento da dívida cresce com o tempo.`}
      </p>
    </div>
  )
}
