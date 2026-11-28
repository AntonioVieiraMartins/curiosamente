import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Comprimido efervescente: tempo aproximado até acabar a efervescência (ilustrativo).
// Base: inteiro em água a 25 °C ≈ 60 s. Em pó: ~4 vezes mais rápido. A cada 10 °C a mais, ~1,5 vez mais rápido.
const AGUAS = [
  { nome: 'Gelada (5 °C)', t: 5 },
  { nome: 'Ambiente (25 °C)', t: 25 },
  { nome: 'Morna (45 °C)', t: 45 },
]

export default function CorridaDoComprimido() {
  const [po, setPo] = useState(false)
  const [agua, setAgua] = useState(1)
  const [mostrar, setMostrar] = useState(false)
  const fatorT = Math.pow(1.5, (AGUAS[agua].t - 25) / 10)
  const tempo = Math.round(60 / (fatorT * (po ? 4 : 1)))
  const tempoBase = 60
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A corrida do comprimido efervescente</p>
      <p className="mt-3 text-sm font-semibold">Comprimido</p>
      <div className="mt-1 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!po} onClick={() => { setPo(false); setMostrar(false) }} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${!po ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Inteiro</button>
        <button type="button" aria-pressed={po} onClick={() => { setPo(true); setMostrar(false) }} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${po ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Triturado em pó</button>
      </div>
      <p className="mt-2 text-sm font-semibold">Água</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Água">
        {AGUAS.map((a, k) => (
          <button key={a.nome} type="button" aria-pressed={k === agua} onClick={() => { setAgua(k); setMostrar(false) }} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === agua ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie'}`}>{a.nome}</button>
        ))}
      </div>
      <button type="button" onClick={() => setMostrar(true)} className="mt-3 min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">Jogar na água</button>
      {mostrar && (
        <div className="mt-3">
          <div className="h-5 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: `${(tempo / 135) * 100}%`, background: 'var(--color-azul)' }} /></div>
        </div>
      )}
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {mostrar
          ? <>A efervescência acabou em cerca de <strong>{tempo} segundos</strong> (o inteiro na água ambiente leva uns {tempoBase}). {po ? 'Triturado, ele tem muito mais superfície em contato com a água. ' : ''}{AGUAS[agua].t > 25 ? 'Na água morna, as partículas se chocam mais e com mais energia. ' : AGUAS[agua].t < 25 ? 'Na água gelada, os choques são mais lentos e fracos. ' : ''}Valores ilustrativos.</>
          : 'Escolha o comprimido e a água. Qual combinação termina primeiro?'}
      </p>
    </div>
  )
}
