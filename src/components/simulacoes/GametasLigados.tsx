import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Gametas de um di-híbrido AaBb. Independentes: 25% cada. Ligados: os parentais ficam com (100 − d)/2 cada
// e os recombinantes com d/2 cada, sendo d a distância em unidades de mapa (centimorgans).
type Modo = 'independentes' | 'cis' | 'trans'
const GAMETAS = ['AB', 'Ab', 'aB', 'ab']

function porcentagens(modo: Modo, d: number) {
  if (modo === 'independentes') return { pct: [25, 25, 25, 25], parental: [false, false, false, false] }
  const par = (100 - d) / 2
  const rec = d / 2
  // cis (AB/ab): parentais AB e ab. trans (Ab/aB): parentais Ab e aB.
  const parental = modo === 'cis' ? [true, false, false, true] : [false, true, true, false]
  return { pct: parental.map((p) => (p ? par : rec)), parental }
}

const fmt = (x: number) => x.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

export default function GametasLigados() {
  const [modo, setModo] = useState<Modo>('cis')
  const [d, setD] = useState(20)
  const [filhotes, setFilhotes] = useState<number[] | null>(null)
  const { pct, parental } = porcentagens(modo, d)

  // O sorteio fica no clique: cada filhote do cruzamento-teste mostra o gameta que veio do di-híbrido
  function sortear() {
    const c = [0, 0, 0, 0]
    for (let i = 0; i < 1000; i++) {
      let r = Math.random() * 100
      let k = 0
      while (k < 3 && r >= pct[k]) { r -= pct[k]; k++ }
      c[k]++
    }
    setFilhotes(c)
  }

  function mudarModo(m: Modo) { setModo(m); setFilhotes(null) }
  function mudarD(v: number) { setD(v); setFilhotes(null) }

  const recombinantes = filhotes ? filhotes.reduce((s, c, k) => s + (parental[k] ? 0 : c), 0) : 0
  const rotulo = { independentes: 'Independentes', cis: 'Ligados em cis (AB/ab)', trans: 'Ligados em trans (Ab/aB)' }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Os gametas de um AaBb</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Posição dos genes">
        {(['independentes', 'cis', 'trans'] as Modo[]).map((m) => (
          <button key={m} type="button" onClick={() => mudarModo(m)} aria-pressed={modo === m} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${modo === m ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{rotulo[m]}</button>
        ))}
      </div>
      {modo !== 'independentes' && <div className="mt-3"><Deslizante rotulo="Distância entre A e B (unidades de mapa)" valor={d} min={0} max={50} aoMudar={mudarD} /></div>}
      <div className="mt-4 space-y-2" aria-live="polite">
        {GAMETAS.map((g, k) => (
          <div key={g} className="flex items-center gap-2 text-sm">
            <span className="w-8 font-serif text-lg">{g}</span>
            <div className="h-6 flex-1 rounded-full bg-fundo">
              <div className={`h-6 rounded-full ${modo === 'independentes' ? 'bg-verde' : parental[k] ? 'bg-azul' : 'bg-coral'}`} style={{ width: `${pct[k] * 2}%` }} />
            </div>
            <span className="w-28 text-right">{fmt(pct[k])}% {modo !== 'independentes' && <span className="text-suave">{parental[k] ? 'parental' : 'recomb.'}</span>}</span>
          </div>
        ))}
      </div>
      <button type="button" onClick={sortear} className="mt-4 min-h-11 rounded-full bg-texto px-4 text-sm font-semibold text-white">Cruzamento-teste com 1000 filhotes</button>
      <p className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {filhotes ? (
          <>Filhotes: {GAMETAS.map((g, k) => `${filhotes[k]} de ${g}`).join(', ')}. {modo === 'independentes'
            ? 'As quatro classes saem quase iguais: é o sinal de genes independentes.'
            : <>Recombinantes: <strong>{recombinantes} em 1000</strong>, ou {fmt(recombinantes / 10)}%. Essa é a estimativa da distância entre os genes.</>}</>
        ) : modo === 'independentes'
          ? 'Genes em cromossomos diferentes: os quatro gametas saem com 25% cada.'
          : d === 0
            ? 'Distância zero: ligação completa. Só saem os dois gametas parentais.'
            : `Os parentais ficam com ${fmt((100 - d) / 2)}% cada e os recombinantes com ${fmt(d / 2)}% cada. Somando os dois recombinantes, dá ${d}%, a distância.`}
      </p>
    </div>
  )
}
