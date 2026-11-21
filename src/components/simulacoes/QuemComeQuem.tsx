import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Cada ser com o que ele come e quem come ele (campo aberto, dados simplificados)
type Ser = { nome: string; papel: string; come: string[]; comidoPor: string[] }

const seres: Ser[] = [
  { nome: 'Capim', papel: 'produtor (faz o próprio alimento com luz)', come: [], comidoPor: ['Gafanhoto', 'Coelho'] },
  { nome: 'Gafanhoto', papel: 'consumidor primário (herbívoro)', come: ['Capim'], comidoPor: ['Sapo'] },
  { nome: 'Coelho', papel: 'consumidor primário (herbívoro)', come: ['Capim'], comidoPor: ['Cobra', 'Raposa', 'Gavião'] },
  { nome: 'Sapo', papel: 'consumidor secundário (come herbívoros)', come: ['Gafanhoto'], comidoPor: ['Cobra', 'Gavião'] },
  { nome: 'Cobra', papel: 'consumidor secundário ou terciário', come: ['Sapo', 'Coelho'], comidoPor: ['Gavião'] },
  { nome: 'Raposa', papel: 'consumidor secundário', come: ['Coelho'], comidoPor: [] },
  { nome: 'Gavião', papel: 'consumidor terciário (topo)', come: ['Cobra', 'Coelho', 'Sapo'], comidoPor: [] },
  { nome: 'Fungo', papel: 'decompositor (recicla restos de todos)', come: ['restos de todos'], comidoPor: [] },
]

export default function QuemComeQuem() {
  const [i, setI] = useState(0)
  const s = seres[i]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem come quem? Toque num ser</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {seres.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} aria-pressed={k === i}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${k === i ? 'border-verde bg-verde/20' : 'border-borda bg-superficie'}`}>
            {x.nome}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <p><strong>{s.nome}</strong>: {s.papel}.</p>
        <p className="mt-2">Come: {s.come.length ? s.come.join(', ') : 'ninguém. Usa luz, água e ar.'}</p>
        <p className="mt-1">É comido por: {s.comidoPor.length ? s.comidoPor.join(', ') : 'ninguém por aqui (é topo da cadeia, ou vira adubo)'}.</p>
        <p className="mt-2 text-suave">Dica: siga as setas de energia. Elas vão de quem é comido para quem come.</p>
      </div>
    </div>
  )
}
