import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { br } from './formatoFisica'

// Lata de 350 mL: qual raio usa menos metal? (a resposta: altura = 2 raios)
const V = 350
const area = (r: number) => 2 * Math.PI * r * r + (2 * V) / r
const rOtimo = Math.cbrt(V / (2 * Math.PI))

export default function LataIdeal() {
  const [r, setR] = useState(2.5)
  const h = V / (Math.PI * r * r)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Lata de 350 mL: quanto metal gasta?</p>
      <div className="mt-3 grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
        <svg viewBox="0 0 200 190" className="mx-auto w-full max-w-[220px] rounded-2xl bg-fundo" role="img" aria-label={`Lata com raio ${br(r, 1)} cm e altura ${br(h, 1)} cm`}>
          {(() => {
            const e = Math.min(70 / r, 150 / h)
            const w = r * e
            const al = h * e
            return (
              <g>
                <rect x={100 - w} y={175 - al} width={2 * w} height={al} fill="var(--color-azul)" fillOpacity="0.2" stroke="var(--color-azul)" strokeWidth="2" />
                <ellipse cx={100} cy={175 - al} rx={w} ry={w * 0.25} fill="var(--color-azul)" fillOpacity="0.35" stroke="var(--color-azul)" strokeWidth="2" />
              </g>
            )
          })()}
        </svg>
        <Grafico aria="Área de metal em função do raio da lata" xmin={2} xmax={8} ymin={200} ymax={500} passoX={1} passoY={100} curvas={[{ f: area }]}>
          {({ X, Y }) => (
            <>
              <circle cx={X(rOtimo)} cy={Y(area(rOtimo))} r={4} fill="var(--color-verde)" />
              <circle cx={X(r)} cy={Y(area(r))} r={5} fill="var(--color-coral)" />
            </>
          )}
        </Grafico>
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Raio da base (cm)" valor={r} min={2} max={8} passo={0.1} aoMudar={setR} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Altura: <strong>{br(h, 1)} cm</strong> (a lata tem sempre 350 cm³). Metal: <strong>{br(area(r), 0)} cm²</strong>. O mínimo é {br(area(rOtimo), 0)} cm² (ponto verde), com raio {br(rOtimo, 2)} cm e altura {br(V / (Math.PI * rOtimo * rOtimo), 2)} cm: a altura é o dobro do raio.
      </p>
    </div>
  )
}
