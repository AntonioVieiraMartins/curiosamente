import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Simples troca: um metal só desloca outro de uma solução se for mais reativo (vier antes na fila).
const FILA = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au']
const NOMES: Record<string, string> = { K: 'potássio', Na: 'sódio', Ca: 'cálcio', Mg: 'magnésio', Al: 'alumínio', Zn: 'zinco', Fe: 'ferro', Pb: 'chumbo', H: 'hidrogênio', Cu: 'cobre', Ag: 'prata', Au: 'ouro' }
const METAIS = ['Zn', 'Fe', 'Cu', 'Ag', 'Mg']
const SOLUCOES = [
  { nome: 'sulfato de cobre (azul)', ion: 'Cu' },
  { nome: 'nitrato de prata', ion: 'Ag' },
  { nome: 'ácido clorídrico', ion: 'H' },
  { nome: 'sulfato de zinco', ion: 'Zn' },
]

export default function FilaDeReatividade() {
  const [m, setM] = useState('Fe')
  const [s, setS] = useState(0)
  const sol = SOLUCOES[s]
  const reage = FILA.indexOf(m) < FILA.indexOf(sol.ion)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem desloca quem? A fila de reatividade</p>
      <ol className="mt-3 flex flex-wrap gap-1 text-sm" aria-label="Fila de reatividade, do mais reativo ao menos reativo">
        {FILA.map((x) => (
          <li key={x} className={`rounded-lg px-2 py-1 font-mono font-semibold ${x === m ? 'bg-azul text-white' : x === sol.ion ? 'bg-coral text-white' : 'bg-fundo'}`}>{x}</li>
        ))}
      </ol>
      <p className="mt-1 text-sm text-suave">← mais reativo · menos reativo →</p>
      <p className="mt-3 text-sm font-semibold">Metal que você mergulha</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Metal">
        {METAIS.map((x) => (
          <button key={x} type="button" aria-pressed={x === m} onClick={() => setM(x)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${x === m ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{NOMES[x]}</button>
        ))}
      </div>
      <p className="mt-2 text-sm font-semibold">Solução no copo</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Solução">
        {SOLUCOES.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === s} onClick={() => setS(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === s ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {m === sol.ion
          ? 'É o mesmo elemento: nada muda.'
          : reage
            ? <><strong>Reage!</strong> O {NOMES[m]} vem antes do {NOMES[sol.ion]} na fila, então "rouba o lugar" dele na solução. {sol.ion === 'H' ? 'Saem bolhas de gás hidrogênio.' : `Forma-se uma camada de ${NOMES[sol.ion]} sobre o metal.`}</>
            : <><strong>Não reage.</strong> O {NOMES[m]} vem depois do {NOMES[sol.ion]} na fila: é menos reativo e não consegue tirá-lo do lugar.</>}
      </p>
    </div>
  )
}
