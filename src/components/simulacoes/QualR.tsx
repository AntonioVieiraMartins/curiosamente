import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Os 5 Rs, do que mais ajuda para o que menos ajuda
const casos = [
  { acao: 'Dizer não a um canudinho de plástico que você não precisa', r: 'Recusar' },
  { acao: 'Comprar só o que vai usar, para gerar menos lixo', r: 'Reduzir' },
  { acao: 'Usar a garrafa de vidro de novo, em vez de jogar fora', r: 'Reutilizar' },
  { acao: 'Separar o papel e a lata para a coleta seletiva', r: 'Reciclar' },
  { acao: 'Pensar se você precisa mesmo de um celular novo', r: 'Repensar' },
  { acao: 'Levar sua sacola de pano ao mercado', r: 'Reutilizar' },
]
const rs = ['Repensar', 'Recusar', 'Reduzir', 'Reutilizar', 'Reciclar']

export default function QualR() {
  const [i, setI] = useState(0)
  const [r, setR] = useState<string | null>(null)
  const c = casos[i]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Qual R? ({i + 1}/{casos.length})</p>
      <p className="mt-3 text-lg font-semibold">{c.acao}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {rs.map((x) => (
          <button key={x} type="button" disabled={r !== null} onClick={() => setR(x)}
            className="min-h-11 rounded-full border border-borda bg-superficie px-4 text-[14px] font-semibold disabled:opacity-60">{x}</button>
        ))}
      </div>
      {r !== null && (
        <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
          {r === c.r ? 'Certo! ' : 'Quase. '}Esta ação é <strong>{c.r}</strong>. Quanto mais cedo na lista (repensar, recusar, reduzir), menos lixo e menos gasto de energia.
          <button type="button" onClick={() => { setI((i + 1) % casos.length); setR(null) }} className="ml-2 mt-2 min-h-11 rounded-full bg-texto px-4 text-[14px] font-semibold text-white">Próximo</button>
        </p>
      )}
    </div>
  )
}
