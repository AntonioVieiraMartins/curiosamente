import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Exercício guiado de número de oxidação: H vale +1, O vale −2 e a soma dá a carga total.
const CASOS = [
  { formula: 'H₂SO₄', alvo: 'S', conta: '2 × (+1) + x + 4 × (−2) = 0', resposta: 6 },
  { formula: 'HNO₃', alvo: 'N', conta: '(+1) + x + 3 × (−2) = 0', resposta: 5 },
  { formula: 'CO₂', alvo: 'C', conta: 'x + 2 × (−2) = 0', resposta: 4 },
  { formula: 'CH₄', alvo: 'C', conta: 'x + 4 × (+1) = 0', resposta: -4 },
  { formula: 'KMnO₄', alvo: 'Mn', conta: '(+1) + x + 4 × (−2) = 0 (K, do grupo 1, vale +1)', resposta: 7 },
  { formula: 'Fe₂O₃', alvo: 'Fe', conta: '2x + 3 × (−2) = 0', resposta: 3 },
  { formula: 'SO₄²⁻', alvo: 'S', conta: 'x + 4 × (−2) = −2 (a soma é a carga do íon)', resposta: 6 },
  { formula: 'O₂', alvo: 'O', conta: 'substância simples: nox zero', resposta: 0 },
]

export default function ContarNox() {
  const [i, setI] = useState(0)
  const [palpite, setPalpite] = useState<number | null>(null)
  const c = CASOS[i]
  const opcoes = [-4, -2, 0, 2, 3, 4, 5, 6, 7]
  const sinal = (n: number) => (n > 0 ? `+${n}` : `${n}`).replace('-', '−')
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Descubra o número de oxidação</p>
      <p className="mt-3 rounded-2xl bg-fundo p-4 text-center font-serif text-2xl">Nox do <strong>{c.alvo}</strong> em {c.formula}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Palpite do nox">
        {opcoes.map((n) => {
          const marca = palpite === null ? 'border-borda bg-superficie' : n === c.resposta ? 'border-verde bg-verde text-white' : n === palpite ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie opacity-60'
          return <button key={n} type="button" onClick={() => setPalpite(n)} className={`min-h-11 min-w-11 rounded-full border px-3 text-sm font-semibold ${marca}`}>{sinal(n)}</button>
        })}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {palpite === null ? 'Lembre: H vale +1, O vale −2, e tudo soma zero (ou a carga do íon).' : <><strong>{palpite === c.resposta ? 'Certo!' : `É ${sinal(c.resposta)}.`}</strong> Conta: {c.conta}, então x = {sinal(c.resposta)}.</>}
      </p>
      <button type="button" onClick={() => { setI((i + 1) % CASOS.length); setPalpite(null) }} className="mt-3 min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Próxima fórmula</button>
    </div>
  )
}
