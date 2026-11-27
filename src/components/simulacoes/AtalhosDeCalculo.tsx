import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Contas de cabeça com produtos notáveis
type Caso = { texto: string; passos: string; resultado: number }
const casos: Caso[] = [
  { texto: '101²', passos: '(100 + 1)² = 100² + 2 · 100 · 1 + 1² = 10.000 + 200 + 1', resultado: 10201 },
  { texto: '99²', passos: '(100 − 1)² = 100² − 2 · 100 · 1 + 1² = 10.000 − 200 + 1', resultado: 9801 },
  { texto: '31²', passos: '(30 + 1)² = 900 + 2 · 30 · 1 + 1 = 900 + 60 + 1', resultado: 961 },
  { texto: '52 · 48', passos: '(50 + 2)(50 − 2) = 50² − 2² = 2.500 − 4', resultado: 2496 },
  { texto: '61 · 59', passos: '(60 + 1)(60 − 1) = 60² − 1² = 3.600 − 1', resultado: 3599 },
  { texto: '998²', passos: '(1.000 − 2)² = 1.000.000 − 2 · 1.000 · 2 + 4 = 1.000.000 − 4.000 + 4', resultado: 996004 },
]

export default function AtalhosDeCalculo() {
  const [i, setI] = useState(0)
  const [mostra, setMostra] = useState(false)
  const c = casos[i]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Contas de cabeça</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {casos.map((x, k) => (
          <button key={x.texto} type="button" onClick={() => { setI(k); setMostra(false) }} aria-pressed={k === i}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${k === i ? 'border-azul bg-azul/20' : 'border-borda bg-superficie'}`}>{x.texto}</button>
        ))}
      </div>
      <p className="mt-3 text-lg font-semibold">Quanto é {c.texto}? Tente de cabeça.</p>
      <button type="button" onClick={() => setMostra(true)} className="mt-2 min-h-11 rounded-full bg-texto px-5 text-[14px] font-semibold text-white">Mostrar o atalho</button>
      {mostra && (
        <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
          {c.texto} = {c.passos} = <strong>{c.resultado.toLocaleString('pt-BR')}</strong>. A ideia: escolha um número redondo perto e use o produto notável.
        </p>
      )}
    </div>
  )
}
