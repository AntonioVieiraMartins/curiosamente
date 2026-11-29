import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { DesenhoDaCrista, type TipoDeCrista } from '../figuras/CristasDaGalinha'

// Crista das galinhas: R e E juntos dão noz, só R dá rosa, só E dá ervilha, nenhum dá simples.
// Os dois genes interagem e criam fenótipos que nenhum deles produz sozinho.
const OPCOES = [2, 1, 0]
const nome = (letra: string, n: number) => letra.repeat(n) + letra.toLowerCase().repeat(2 - n)

function crista(r: number, e: number): TipoDeCrista {
  if (r > 0 && e > 0) return 'noz'
  if (r > 0) return 'rosa'
  if (e > 0) return 'ervilha'
  return 'simples'
}

const TEXTO: Record<TipoDeCrista, string> = {
  noz: 'Os dois genes têm alelo dominante: os efeitos se juntam e aparece uma crista nova, a noz.',
  rosa: 'Só o gene R tem alelo dominante: crista rosa.',
  ervilha: 'Só o gene E tem alelo dominante: crista ervilha.',
  simples: 'Nenhum alelo dominante: a crista simples, a da galinha mais comum.',
}

export default function CristaDaGalinha() {
  const [r, setR] = useState(1)
  const [e, setE] = useState(1)
  const tipo = crista(r, e)

  const fila = (letra: string, v: number, set: (n: number) => void) => (
    <div role="group" aria-label={`Gene ${letra}`} className="flex flex-wrap gap-2">
      {OPCOES.map((n) => (
        <button key={n} type="button" onClick={() => set(n)} aria-pressed={v === n} className={`min-h-11 min-w-16 rounded-full border px-3 text-sm font-semibold ${v === n ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie'}`}>{nome(letra, n)}</button>
      ))}
    </div>
  )

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Monte a crista da galinha</p>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
        <svg viewBox="0 0 120 100" className="mx-auto h-32 w-40 shrink-0" role="img" aria-label={`Galinha com crista ${tipo}`}>
          <DesenhoDaCrista tipo={tipo} x={56} y={58} />
        </svg>
        <div className="flex-1 space-y-3">
          <div><p className="mb-1 text-sm font-semibold">Gene R</p>{fila('R', r, setR)}</div>
          <div><p className="mb-1 text-sm font-semibold">Gene E</p>{fila('E', e, setE)}</div>
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{nome('R', r)}{nome('E', e)}: crista {tipo}.</strong> {TEXTO[tipo]}
      </p>
    </div>
  )
}
