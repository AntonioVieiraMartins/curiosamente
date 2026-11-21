import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Teia simplificada: o que cada ser come. Tire um ser e veja quem sofre.
const come: Record<string, string[]> = {
  Capim: [],
  Gafanhoto: ['Capim'],
  Coelho: ['Capim'],
  Sapo: ['Gafanhoto'],
  Cobra: ['Sapo', 'Coelho'],
  Raposa: ['Coelho'],
  Gavião: ['Cobra', 'Coelho', 'Sapo'],
}
const nomes = Object.keys(come)

export default function TeiaERemocao() {
  const [fora, setFora] = useState<string[]>([])
  const alternar = (n: string) => setFora((f) => (f.includes(n) ? f.filter((x) => x !== n) : [...f, n]))

  // Quem some em cascata: perdeu todas as fontes de comida
  const sumiram = new Set(fora)
  let mudou = true
  while (mudou) {
    mudou = false
    for (const n of nomes) {
      if (!sumiram.has(n) && come[n].length > 0 && come[n].every((p) => sumiram.has(p))) { sumiram.add(n); mudou = true }
    }
  }
  const situacao = (n: string) => {
    if (fora.includes(n)) return { txt: 'retirado por você', cls: 'bg-fundo text-suave line-through' }
    if (sumiram.has(n)) return { txt: 'sem comida: some junto', cls: 'bg-coral/20' }
    if (come[n].some((p) => sumiram.has(p))) return { txt: 'perdeu uma fonte de comida', cls: 'bg-amarelo/30' }
    const livre = nomes.some((p) => come[p].includes(n) && sumiram.has(p))
    if (livre) return { txt: 'menos predadores: pode aumentar', cls: 'bg-azul/20' }
    return { txt: 'sem mudança direta', cls: 'bg-verde/15' }
  }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Retire um ser da teia e veja quem sofre</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {nomes.map((n) => {
          const s = situacao(n)
          return (
            <button key={n} type="button" onClick={() => alternar(n)} aria-pressed={fora.includes(n)}
              className={`min-h-11 rounded-2xl border border-borda px-4 py-2 text-left text-[14px] ${s.cls}`}>
              <strong>{n}</strong> <span className="text-suave">({come[n].length ? 'come ' + come[n].join(', ') : 'produtor'})</span>
              <span className="block text-[13px]">{s.txt}</span>
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fora.length === 0 ? 'Toque num ser para tirá-lo da teia. Toque de novo para devolvê-lo.' : `Seres que sumiram junto com os retirados: ${[...sumiram].filter((n) => !fora.includes(n)).join(', ') || 'nenhum'}. Quanto mais ligações a teia tem, mais ela aguenta.`}
      </p>
      <button type="button" onClick={() => setFora([])} className="mt-2 min-h-11 rounded-full border border-borda bg-superficie px-4 text-[14px] font-semibold">Limpar</button>
    </div>
  )
}
