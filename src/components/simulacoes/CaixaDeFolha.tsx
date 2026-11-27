import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { br } from './formatoFisica'

// Caixa sem tampa: corte quadrados iguais nos cantos de uma folha quadrada e dobre as abas
export default function CaixaDeFolha() {
  const [lado, setLado] = useState(24)
  const [x, setX] = useState(2)
  const xmax = lado / 2 - 0.5
  const xx = Math.min(x, xmax)
  const vol = (c: number) => c * (lado - 2 * c) ** 2
  const vMax = vol(lado / 6)
  const e = 110 / lado
  const ox = 15
  const oy = 20

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Caixa de uma folha: qual corte dá mais volume?</p>
      <div className="mt-3 grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
        <svg viewBox="0 0 150 150" className="mx-auto w-full max-w-[200px] rounded-2xl bg-fundo" role="img" aria-label={`Folha de ${lado} centímetros com cantos de ${br(xx, 1)} centímetros recortados`}>
          <rect x={ox} y={oy} width={lado * e} height={lado * e} fill="var(--color-azul)" fillOpacity="0.2" stroke="var(--color-azul)" strokeWidth="1.5" />
          {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => (
            <rect key={`${a}${b}`} x={ox + a * (lado - xx) * e} y={oy + b * (lado - xx) * e} width={xx * e} height={xx * e} fill="var(--color-coral)" fillOpacity="0.5" stroke="var(--color-coral)" />
          ))}
        </svg>
        <Grafico aria="Volume da caixa em função do tamanho do corte" xmin={0} xmax={lado / 2} ymin={0} ymax={Math.ceil((vMax * 1.15) / 100) * 100} passoX={lado / 6} passoY={Math.max(50, Math.round(vMax / 4 / 50) * 50)} curvas={[{ f: vol }]}>
          {({ X, Y }) => (
            <>
              <circle cx={X(lado / 6)} cy={Y(vMax)} r={4} fill="var(--color-verde)" />
              <circle cx={X(xx)} cy={Y(vol(xx))} r={5} fill="var(--color-coral)" />
            </>
          )}
        </Grafico>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Lado da folha (cm)" valor={lado} min={12} max={30} passo={6} aoMudar={setLado} />
        <Deslizante rotulo="Corte nos cantos (cm)" valor={xx} min={0.5} max={xmax} passo={0.5} aoMudar={setX} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A caixa tem base de {br(lado - 2 * xx, 1)} × {br(lado - 2 * xx, 1)} cm e altura {br(xx, 1)} cm: volume <strong>{br(vol(xx), 0)} cm³</strong>. O máximo, {br(vMax, 0)} cm³, sai cortando {br(lado / 6, 0)} cm (um sexto do lado).
      </p>
    </div>
  )
}
