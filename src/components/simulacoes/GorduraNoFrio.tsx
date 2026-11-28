import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Gorduras saturadas (cadeias retas) se empilham bem e são sólidas na temperatura ambiente;
// insaturadas (com "dobras" nas ligações duplas) se empilham mal e são líquidas (óleos). Faixas de fusão aproximadas.
const GORDURAS = [
  { nome: 'Manteiga (mais saturada)', fusao: 33, dobras: false },
  { nome: 'Óleo de soja (mais insaturado)', fusao: -10, dobras: true },
  { nome: 'Azeite de oliva', fusao: 0, dobras: true },
  { nome: 'Gordura de coco', fusao: 24, dobras: false },
]

export default function GorduraNoFrio() {
  const [g, setG] = useState(0)
  const [temp, setTemp] = useState(25)
  const x = GORDURAS[g]
  const solida = temp < x.fusao
  const cadeia = (k: number) => {
    const y0 = 15 + k * 16
    if (!x.dobras) return `M30 ${y0} h 140`
    return `M30 ${y0 + (solida ? 0 : (k % 2) * 4)} h 60 l 14 ${k % 2 ? -8 : 8} h 66`
  }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Por que a manteiga é sólida e o óleo é líquido?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Gordura">
        {GORDURAS.map((y, k) => (
          <button key={y.nome} type="button" aria-pressed={k === g} onClick={() => setG(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === g ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{y.nome}</button>
        ))}
      </div>
      <svg viewBox="0 0 200 100" className="mx-auto mt-3 h-auto w-full max-w-[320px]" role="img" aria-label={x.dobras ? 'Cadeias com dobras, mal empilhadas' : 'Cadeias retas, bem empilhadas'}>
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={cadeia(k)} fill="none" stroke={x.dobras ? 'var(--color-amarelo-escuro)' : 'var(--color-coral)'} strokeWidth={5} strokeLinecap="round" />)}
      </svg>
      <Deslizante rotulo="Temperatura (°C)" valor={temp} min={-20} max={40} passo={5} aoMudar={setTemp} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A {temp} °C, {x.nome.split(' (')[0].toLowerCase()} está <strong>{solida ? 'sólida' : 'líquida'}</strong> (ela derrete perto de {x.fusao} °C). {x.dobras ? 'As ligações duplas das gorduras insaturadas fazem "dobras" nas cadeias, que não se encaixam bem: ficam líquidas mesmo no frio da geladeira.' : 'As cadeias saturadas são retas e se empilham como lápis numa caixa, atraindo-se bastante: ficam sólidas na temperatura ambiente.'} Faixas aproximadas: as gorduras reais são misturas.
      </p>
    </div>
  )
}
