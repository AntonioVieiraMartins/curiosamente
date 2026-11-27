import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { br } from './formatoFisica'

// Roda-gigante: a altura da cabine ao longo do tempo é uma onda de seno (começa embaixo, no embarque)
export default function RodaGiganteESeno() {
  const [R, setR] = useState(15)
  const [T, setT] = useState(80)
  const [t, setT2] = useState(20)
  const base = 2
  const h = (x: number) => base + R - R * Math.cos((2 * Math.PI * x) / T)
  const ang = (2 * Math.PI * t) / T
  const cx = 100
  const cy = 100
  const rr = 75
  const bx = cx + rr * Math.sin(ang)
  const by = cy + rr * Math.cos(ang)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Roda-gigante: altura × tempo</p>
      <div className="mt-3 grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
        <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-[220px] rounded-2xl bg-fundo" role="img" aria-label={`Roda-gigante com cabine a ${br(h(t), 1)} metros de altura`}>
          <line x1={10} y1={cy + rr + 12} x2={190} y2={cy + rr + 12} stroke="var(--color-texto)" strokeOpacity="0.5" />
          <circle cx={cx} cy={cy} r={rr} fill="none" stroke="var(--color-texto)" strokeOpacity="0.5" strokeWidth="1.5" />
          <line x1={cx} y1={cy} x2={bx} y2={by} stroke="var(--color-suave)" strokeDasharray="3 3" />
          <circle cx={bx} cy={by} r={7} fill="var(--color-coral)" />
        </svg>
        <Grafico aria="Altura da cabine em função do tempo" xmin={0} xmax={T} ymin={0} ymax={2 * R + base + 2} passoX={T / 4} passoY={R >= 20 ? 20 : 10} curvas={[{ f: h }]}>
          {({ X, Y }) => (
            <>
              <line x1={X(t)} y1={Y(0)} x2={X(t)} y2={Y(h(t))} stroke="var(--color-coral)" strokeDasharray="3 3" />
              <circle cx={X(t)} cy={Y(h(t))} r={5} fill="var(--color-coral)" />
            </>
          )}
        </Grafico>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Raio da roda (m)" valor={R} min={5} max={30} passo={5} aoMudar={setR} />
        <Deslizante rotulo="Tempo de uma volta (s)" valor={T} min={40} max={120} passo={20} aoMudar={setT} />
        <Deslizante rotulo="Instante (s)" valor={t} min={0} max={T} passo={5} aoMudar={setT2} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        No instante {t} s a cabine está a <strong>{br(h(t), 1)} m</strong>. Altura máxima: {2 * R + base} m (no topo). Mínima: {base} m (embarque). Amplitude da onda: {R} m. Período: {T} s.
      </p>
    </div>
  )
}
