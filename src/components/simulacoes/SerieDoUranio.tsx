import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Leis de Soddy: emitir alfa (núcleo de hélio, 4 e 2) tira 4 do número de massa e 2 do atômico;
// emitir beta (um nêutron vira próton e solta um elétron) soma 1 ao atômico e mantém a massa.
// A série natural do urânio-238 termina no chumbo-206, estável, depois de 8 alfas e 6 betas.
const SIMBOLOS: Record<number, string> = {
  78: 'Pt', 79: 'Au', 80: 'Hg', 81: 'Tl', 82: 'Pb', 83: 'Bi', 84: 'Po', 85: 'At', 86: 'Rn',
  87: 'Fr', 88: 'Ra', 89: 'Ac', 90: 'Th', 91: 'Pa', 92: 'U', 93: 'Np', 94: 'Pu',
}

export default function SerieDoUranio() {
  const [z, setZ] = useState(92)
  const [a, setA] = useState(238)
  const [alfas, setAlfas] = useState(0)
  const [betas, setBetas] = useState(0)

  function alfa() {
    if (z - 2 < 78) return
    setZ(z - 2)
    setA(a - 4)
    setAlfas(alfas + 1)
  }
  function beta() {
    if (z + 1 > 94) return
    setZ(z + 1)
    setBetas(betas + 1)
  }
  function recomecar() {
    setZ(92)
    setA(238)
    setAlfas(0)
    setBetas(0)
  }

  const chegou = z === 82 && a === 206
  const nome = SIMBOLOS[z] ?? '?'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Do urânio-238 ao chumbo-206</p>
      <div className="mt-3 flex items-center justify-center gap-4">
        <div className="text-right font-serif leading-tight">
          <p className="text-lg">{a}</p>
          <p className="text-lg">{z}</p>
        </div>
        <p className="font-serif text-6xl">{nome}</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Alfas emitidas</p><p className="font-serif text-2xl">{alfas}</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Betas emitidas</p><p className="font-serif text-2xl">{betas}</p></div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={alfa} className="min-h-11 rounded-full bg-coral px-4 text-sm font-semibold text-white">Emitir alfa (A − 4, Z − 2)</button>
        <button type="button" onClick={beta} className="min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">Emitir beta (Z + 1)</button>
        <button type="button" onClick={recomecar} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {chegou
          ? `Chegou ao chumbo-206, que é estável: a série para aqui. Foram ${alfas} alfas e ${betas} betas, como na natureza.`
          : a === 206
            ? `O número de massa já é 206, mas o número atômico é ${z}, não 82. Ajuste com betas (que sobem Z) ou reveja as alfas.`
            : a < 206
              ? 'A massa passou de 206: alfas demais. Recomece.'
              : `Faltam ${(a - 206) / 4} alfas para a massa chegar a 206. Só a alfa muda a massa; a beta só ajusta o número atômico.`}
      </p>
    </div>
  )
}
