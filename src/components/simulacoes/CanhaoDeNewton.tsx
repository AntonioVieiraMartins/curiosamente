import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Canhão de Newton: lançamento horizontal de 100 km de altura, sem ar. Integração passo a passo (km e km/s).
const GM = 398600 // km³/s², Terra
const R = 6371 // km
export default function CanhaoDeNewton() {
  const [v, setV] = useState(5)
  const r0 = R + 100
  const esc = Math.sqrt((2 * GM) / r0)
  const circ = Math.sqrt(GM / r0)
  let x = 0
  let y = r0
  let vx = v
  let vy = 0
  const dt = 5
  const k = 40 / R
  const cx = 145
  const cy = 100
  const pts: string[] = [`${cx + x * k},${cy - y * k}`]
  let caiu = false
  for (let i = 0; i < 3500; i++) {
    const r = Math.hypot(x, y)
    if (r < R) {
      caiu = true
      break
    }
    const a = -GM / (r * r * r)
    vx += a * x * dt
    vy += a * y * dt
    x += vx * dt
    y += vy * dt
    if (i % 3 === 0) pts.push(`${(cx + x * k).toFixed(1)},${(cy - y * k).toFixed(1)}`)
    if (r > 20 * R) break
  }
  const resultado = caiu
    ? 'A bola cai de volta na Terra: ainda está devagar demais para "errar" o chão.'
    : v >= esc
      ? 'Passou da velocidade de escape: a bola vai embora para sempre.'
      : v >= circ - 0.05 && v <= circ + 0.05
        ? 'Quase um círculo: é uma órbita. A bola cai sem parar, mas o chão se curva junto.'
        : 'Não cai: dá voltas em órbita, em forma de elipse.'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O canhão de Newton (sem ar)</p>
      <svg viewBox="0 0 290 200" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Trajetória de uma bola lançada de uma montanha alta">
        <circle cx={cx} cy={cy} r={40} fill="var(--color-azul)" fillOpacity="0.3" stroke="var(--color-azul)" />
        <polyline points={pts.join(' ')} fill="none" stroke="var(--color-coral)" strokeWidth="1.8" />
        <circle cx={cx} cy={cy - r0 * k} r={3.5} fill="var(--color-texto)" />
      </svg>
      <div className="mt-3">
        <Controle rotulo={`Velocidade de lançamento: ${br(v)} km/s`} valor={v} min={1} max={11.5} passo={0.1} cor="coral" aoMudar={setV} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {resultado} A velocidade circular a 100 km de altura é cerca de {br(circ)} km/s e a de escape, cerca de {br(esc)} km/s. (Na prática, 100 km ainda tem um pouco de ar; aqui desprezamos.)
      </p>
    </div>
  )
}
