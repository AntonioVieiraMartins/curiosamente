import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Quanta água do planeta dá para beber? Valores aproximados (porcentagens redondas).
const passos = [
  { titulo: 'Toda a água da Terra', itens: [{ nome: 'Água salgada', v: 97.5, c: 'var(--color-azul)' }, { nome: 'Água doce', v: 2.5, c: 'var(--color-verde)' }] },
  { titulo: 'Só a água doce', itens: [{ nome: 'Geleiras e neves', v: 69, c: 'var(--color-borda)' }, { nome: 'Subterrânea', v: 30, c: 'var(--color-amarelo)' }, { nome: 'Rios, lagos e outras', v: 1, c: 'var(--color-coral)' }] },
]

export default function AguaDoPlaneta() {
  const [p, setP] = useState(0)
  const atual = passos[p]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">{atual.titulo} (porcentagem aproximada)</p>
      <div className="mt-3 flex h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label={atual.itens.map((x) => `${x.nome}: ${x.v}%`).join(', ')}>
        {atual.itens.map((x) => <div key={x.nome} style={{ width: `${x.v}%`, background: x.c, minWidth: '4px' }} />)}
      </div>
      <ul className="mt-3 space-y-1 text-[15px]">
        {atual.itens.map((x) => (
          <li key={x.nome}><span className="mr-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: x.c }} />{x.nome}: <strong>{x.v.toLocaleString('pt-BR')}%</strong></li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {p === 0 ? 'Quase toda a água do planeta é salgada. A parte doce é pequena.' : 'Da água doce, a maior parte está congelada ou debaixo da terra. A que corre em rios e lagos, a mais fácil de usar, é só cerca de 1% da água doce, uma fatia minúscula do total.'}
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => setP(0)} disabled={p === 0} className="min-h-11 rounded-full border border-borda bg-superficie px-4 text-[14px] font-semibold disabled:opacity-40">Toda a água</button>
        <button type="button" onClick={() => setP(1)} disabled={p === 1} className="min-h-11 rounded-full bg-texto px-4 text-[14px] font-semibold text-white disabled:opacity-40">Só a água doce</button>
      </div>
    </div>
  )
}
