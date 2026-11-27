import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Grade 10 x 10 de floresta. Cortar quadradinhos separa a mata em pedaços (fragmentos).
const N = 10

function analisar(cortado: boolean[]) {
  const visto = new Array<boolean>(N * N).fill(false)
  const tamanhos: number[] = []
  for (let i = 0; i < N * N; i++) {
    if (cortado[i] || visto[i]) continue
    let tam = 0
    const pilha = [i]
    visto[i] = true
    while (pilha.length) {
      const c = pilha.pop() as number
      tam++
      const l = Math.floor(c / N), col = c % N
      const viz = [l > 0 ? c - N : -1, l < N - 1 ? c + N : -1, col > 0 ? c - 1 : -1, col < N - 1 ? c + 1 : -1]
      for (const v of viz) if (v >= 0 && !cortado[v] && !visto[v]) { visto[v] = true; pilha.push(v) }
    }
    tamanhos.push(tam)
  }
  return tamanhos
}

export default function FragmentacaoDaFloresta() {
  const [cortado, setCortado] = useState<boolean[]>(new Array(N * N).fill(false))
  const alternar = (i: number) => setCortado((c) => c.map((x, k) => (k === i ? !x : x)))
  const estrada = () => setCortado((c) => c.map((x, k) => (k % N === 5 ? true : x)))
  const tamanhos = analisar(cortado)
  const restante = tamanhos.reduce((a, b) => a + b, 0)
  const maior = tamanhos.length ? Math.max(...tamanhos) : 0
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Fragmentação: toque nos quadrados para desmatar</p>
      <div className="mt-3 grid max-w-xs gap-0.5" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>
        {cortado.map((c, i) => (
          <button key={i} type="button" onClick={() => alternar(i)} aria-label={`Quadrado ${i + 1}: ${c ? 'desmatado' : 'floresta'}`} aria-pressed={c}
            className="aspect-square rounded-sm" style={{ background: c ? 'var(--color-amarelo)' : 'var(--color-verde)', minHeight: '24px' }} />
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={estrada} className="min-h-11 rounded-full border border-borda bg-superficie px-4 text-[14px] font-semibold">Abrir uma estrada</button>
        <button type="button" onClick={() => setCortado(new Array(N * N).fill(false))} className="min-h-11 rounded-full border border-borda bg-superficie px-4 text-[14px] font-semibold">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Sobraram {restante} de 100 quadrados de floresta, em <strong>{tamanhos.length}</strong> {tamanhos.length === 1 ? 'pedaço' : 'pedaços'}. O maior tem {maior}. Bichos grandes precisam de pedaços grandes e ligados, e uma estrada pode dividir a mata sem derrubar quase nada.
      </p>
    </div>
  )
}
