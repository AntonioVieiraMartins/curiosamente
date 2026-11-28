import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Distribuição binomial: P(k sucessos em n tentativas) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ
const comb = (n: number, k: number) => {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return r
}

export default function DistribuicaoBinomial() {
  const [n, setN] = useState(5)
  const [pct, setPct] = useState(50)
  const [k, setK] = useState(3)
  const p = pct / 100
  const kk = Math.min(k, n)
  const probs = Array.from({ length: n + 1 }, (_, i) => comb(n, i) * p ** i * (1 - p) ** (n - i))
  const maior = Math.max(...probs)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantos sucessos em n tentativas?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Tentativas (n)" valor={n} min={1} max={20} aoMudar={setN} />
        <Deslizante rotulo="Chance de sucesso (%)" valor={pct} min={5} max={95} passo={5} aoMudar={setPct} />
        <Deslizante rotulo="Sucessos (k)" valor={kk} min={0} max={n} aoMudar={setK} />
      </div>
      <div className="mt-4 flex h-36 items-end gap-0.5 rounded-2xl bg-fundo p-2" aria-hidden>
        {probs.map((v, i) => (
          <div key={i} className="flex flex-1 flex-col items-center justify-end">
            <div className={`w-full rounded-t ${i === kk ? 'bg-coral' : 'bg-azul'}`} style={{ height: `${(v / maior) * 100}%` }} />
            {n <= 12 && <span className="mt-0.5 text-[10px] text-suave">{i}</span>}
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        P(exatamente {kk} sucessos) = C({n}, {kk}) · {br(p, 2)}<sup>{kk}</sup> · {br(1 - p, 2)}<sup>{n - kk}</sup> = <strong>{br(probs[kk] * 100, 2)}%</strong>. A barra vermelha é esse valor. Em média, são n · p = <strong>{br(n * p, 2)}</strong> sucessos, perto de onde fica a barra mais alta.
      </p>
    </div>
  )
}
