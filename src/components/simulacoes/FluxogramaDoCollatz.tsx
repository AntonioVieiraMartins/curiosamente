import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Algoritmo com decisão e repetição: se par, divide por 2; se ímpar, multiplica por 3 e soma 1; repete até chegar a 1
export default function FluxogramaDoCollatz() {
  const [n0, setN0] = useState(6)
  const [passo, setPasso] = useState(0)
  const seq: number[] = [n0]
  let guarda = 0
  while (seq[seq.length - 1] !== 1 && guarda < 500) {
    const n = seq[seq.length - 1]
    seq.push(n % 2 === 0 ? n / 2 : 3 * n + 1)
    guarda++
  }
  const p = Math.min(passo, seq.length - 1)
  const atual = seq[p]
  const maximo = Math.max(...seq)
  const w = 280 / seq.length

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Um algoritmo com "se" e "repita"</p>
      <div className="mt-3 rounded-2xl bg-fundo p-3 text-sm leading-6">
        <p><strong>1.</strong> Comece com um número n.</p>
        <p><strong>2.</strong> Se n = 1, <strong>pare</strong>.</p>
        <p><strong>3.</strong> <strong>Se</strong> n é par, n ← n ÷ 2. <strong>Senão</strong>, n ← 3n + 1.</p>
        <p><strong>4.</strong> Volte ao passo 2.</p>
      </div>
      <div className="mt-3"><Deslizante rotulo="Número inicial" valor={n0} min={2} max={60} aoMudar={(v) => { setN0(v); setPasso(0) }} /></div>
      <div className="mt-3"><Deslizante rotulo="Passo" valor={p} min={0} max={seq.length - 1} aoMudar={setPasso} /></div>
      <svg viewBox="0 0 300 100" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Valores de n a cada passo">
        {seq.map((v, i) => <rect key={i} x={10 + i * w} y={90 - (v / maximo) * 80} width={Math.max(w - 1, 1)} height={(v / maximo) * 80} fill={i === p ? 'var(--color-coral)' : 'var(--color-azul)'} opacity={i <= p ? 1 : 0.35} />)}
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Passo {p}: n = <strong>{atual}</strong>{atual === 1 ? '. Parou!' : atual % 2 === 0 ? `, par, então o próximo é ${atual} ÷ 2 = ${atual / 2}.` : `, ímpar, então o próximo é 3 × ${atual} + 1 = ${3 * atual + 1}.`} Começando em {n0}, o algoritmo leva <strong>{seq.length - 1} passos</strong> para chegar a 1 (o maior valor no caminho é {maximo}). Ninguém sabe provar que sempre chega a 1: é a conjectura de Collatz.
      </p>
    </div>
  )
}
