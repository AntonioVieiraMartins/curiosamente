import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { caminhoConica, pontosConica } from './geo/conicas'
import { br } from './formatoFisica'

// A excentricidade e define a forma: 0 círculo, entre 0 e 1 elipse, 1 parábola, acima de 1 hipérbole
const EXEMPLOS = [
  { nome: 'Terra', e: 0.017 },
  { nome: 'Mercúrio', e: 0.21 },
  { nome: 'Cometa Halley', e: 0.97 },
  { nome: "ʻOumuamua", e: 1.2 },
]

export default function ExcentricidadeEForma() {
  const [e, setE] = useState(0.5)
  const nome = e === 0 ? 'círculo' : e < 1 ? 'elipse' : e === 1 ? 'parábola' : 'hipérbole'
  const A = 70
  const pts = e < 1 ? pontosConica(e, A * (1 - e * e)) : pontosConica(e, 28, 160)
  const cx = e < 1 ? 150 + A * e : 40
  const foco = e < 1 ? { x: 150, y: 105 } : { x: 40, y: 105 }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Excentricidade: quanto a curva "foge" do círculo</p>
      <svg viewBox="0 0 300 210" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Cônica com excentricidade ${br(e, 2)}: ${nome}`}>
        <clipPath id="recorteExc"><rect x={3} y={3} width={294} height={204} /></clipPath>
        <g clipPath="url(#recorteExc)">
          <line x1={10} y1={105} x2={290} y2={105} stroke="var(--color-texto)" strokeOpacity="0.25" />
          <path d={caminhoConica(pts, cx, 105)} fill="var(--color-azul)" fillOpacity="0.08" stroke="var(--color-azul)" strokeWidth="2.5" />
        </g>
        <circle cx={foco.x} cy={foco.y} r={4} fill="var(--color-coral)" />
        <text x={foco.x + 6} y={foco.y - 6} fontSize="9" fill="var(--color-coral)">foco</text>
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Excentricidade (e)" valor={e} min={0} max={2} passo={0.05} aoMudar={setE} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        e = <strong>{br(e, 2)}</strong>: <strong>{nome}</strong>. {e === 1 ? 'Exatamente 1: a parábola, a fronteira entre curvas fechadas e abertas.' : e < 1 ? 'Quanto mais perto de 1, mais achatada e comprida a elipse.' : 'Acima de 1, a curva se abre em dois ramos (aqui, um só aparece).'}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {EXEMPLOS.map((x) => (
          <button key={x.nome} type="button" onClick={() => setE(Math.round(x.e * 20) / 20)} className="min-h-11 rounded-full border border-borda bg-superficie px-3 text-sm font-semibold">
            {x.nome} (e ≈ {br(x.e, x.e < 0.1 ? 3 : 2)})
          </button>
        ))}
      </div>
    </div>
  )
}
