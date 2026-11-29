import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Efeitos coligativos na água: ΔTc = 1,86 · W · i e ΔTe = 0,52 · W · i (W em mol/kg).
// Considera ionização total (i ideal); na prática, o i real dos sais é um pouco menor.
const SOLUTOS = [
  { nome: 'Glicose', i: 1, como: 'molecular: cada molécula continua sendo 1 partícula' },
  { nome: 'Sacarose (açúcar)', i: 1, como: 'molecular: 1 partícula por molécula' },
  { nome: 'NaCl (sal)', i: 2, como: 'iônico: Na⁺ + Cl⁻, 2 partículas' },
  { nome: 'CaCl₂', i: 3, como: 'iônico: Ca²⁺ + 2 Cl⁻, 3 partículas' },
]

export default function ContaParticulas() {
  const [s, setS] = useState(2)
  const [w, setW] = useState(1)
  const soluto = SOLUTOS[s]
  const particulas = w * soluto.i
  const dTc = 1.86 * particulas
  const dTe = 0.52 * particulas
  const f = (x: number) => x.toFixed(2).replace('.', ',')
  const bolinhas = Math.round(particulas * 6)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Dissolva e veja a água congelar e ferver em outra temperatura</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Soluto">
        {SOLUTOS.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setS(k)} aria-pressed={s === k} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${s === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Mols de soluto por quilo de água" valor={w} min={0} max={2} passo={0.25} aoMudar={setW} />
      </div>
      <svg viewBox="0 0 320 60" className="mt-2 h-auto w-full" role="img" aria-label={`${bolinhas} bolinhas representando as partículas dissolvidas`}>
        <rect x={2} y={2} width={316} height={56} rx={10} fill="var(--color-azul-claro)" fillOpacity={0.5} />
        {Array.from({ length: bolinhas }, (_, k) => (
          <circle key={k} cx={14 + (k % 24) * 12.5} cy={16 + Math.floor(k / 24) * 14} r={4.5} fill="var(--color-coral)" />
        ))}
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Partículas</p><p className="font-serif text-xl">{f(particulas)} mol/kg</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Congela a</p><p className="font-serif text-xl">{dTc === 0 ? '0' : `−${f(dTc)}`} °C</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Ferve a</p><p className="font-serif text-xl">{f(100 + dTe)} °C</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {soluto.nome} é {soluto.como}. O efeito depende só do <strong>número de partículas</strong>: 1 mol de CaCl₂ abaixa o ponto de congelamento três vezes mais que 1 mol de glicose. (A 1 atm, supondo que o sal se separa totalmente em íons.)
      </p>
    </div>
  )
}
