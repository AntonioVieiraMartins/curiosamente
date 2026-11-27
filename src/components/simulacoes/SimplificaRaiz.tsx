import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Tira da raiz o maior quadrado perfeito que dividir o número: √72 = √(36 · 2) = 6√2
function simplificar(n: number) {
  let fora = 1
  let dentro = n
  for (let d = Math.floor(Math.sqrt(n)); d >= 2; d--) {
    if (n % (d * d) === 0) { fora = d; dentro = n / (d * d); break }
  }
  return { fora, dentro }
}

export default function SimplificaRaiz() {
  const [n, setN] = useState(72)
  const { fora, dentro } = simplificar(n)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Simplificando √{n}</p>
      <div className="mt-3">
        <Deslizante rotulo="Número dentro da raiz" valor={n} min={2} max={200} passo={1} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fora === 1
          ? <>Nenhum quadrado perfeito (4, 9, 16, 25...) divide {n}, então √{n} <strong>já está simplificada</strong>.</>
          : <>O maior quadrado perfeito que divide {n} é {fora * fora}, e {n} = {fora * fora} · {dentro}. Então √{n} = √{fora * fora} · √{dentro} = <strong>{fora}{dentro === 1 ? '' : `√${dentro}`}</strong>.</>}
        {' '}Conferindo: √{n} ≈ {Math.sqrt(n).toLocaleString('pt-BR', { maximumFractionDigits: 4 })}{fora > 1 && dentro > 1 ? ` e ${fora} · √${dentro} ≈ ${(fora * Math.sqrt(dentro)).toLocaleString('pt-BR', { maximumFractionDigits: 4 })}` : ''}.
      </p>
    </div>
  )
}
