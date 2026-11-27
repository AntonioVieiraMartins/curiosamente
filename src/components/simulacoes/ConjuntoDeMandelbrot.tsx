import { useEffect, useRef, useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Mandelbrot: para cada ponto c, repita z → z² + c a partir de 0. Se z nunca passa de 2, c está no conjunto.
const W = 240
const H = 160
const RE0 = -2.2
const RE1 = 0.8
const IM0 = -1
const IM1 = 1
const MAX = 50

export default function ConjuntoDeMandelbrot() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [re, setRe] = useState(-0.75)
  const [im, setIm] = useState(0.1)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const img = ctx.createImageData(W, H)
    for (let py = 0; py < H; py++) {
      for (let px = 0; px < W; px++) {
        const cr = RE0 + (px / W) * (RE1 - RE0)
        const ci = IM1 - (py / H) * (IM1 - IM0)
        let zr = 0
        let zi = 0
        let k = 0
        while (k < MAX && zr * zr + zi * zi <= 4) {
          const t = zr * zr - zi * zi + cr
          zi = 2 * zr * zi + ci
          zr = t
          k++
        }
        const o = (py * W + px) * 4
        if (k === MAX) {
          img.data[o] = 43
          img.data[o + 1] = 43
          img.data[o + 2] = 43
        } else {
          const f = k / MAX
          img.data[o] = 230 - 170 * f
          img.data[o + 1] = 240 - 120 * f
          img.data[o + 2] = 255 - 30 * f
        }
        img.data[o + 3] = 255
      }
    }
    ctx.putImageData(img, 0, 0)
  }, [])

  // órbita do ponto escolhido
  const orb: number[] = []
  let zr = 0
  let zi = 0
  let escapou = -1
  for (let k = 1; k <= 40; k++) {
    const t = zr * zr - zi * zi + re
    zi = 2 * zr * zi + im
    zr = t
    const m = Math.hypot(zr, zi)
    if (k <= 8) orb.push(m)
    if (m > 2) {
      escapou = k
      break
    }
  }
  const mx = ((re - RE0) / (RE1 - RE0)) * W
  const my = ((IM1 - im) / (IM1 - IM0)) * H

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Conjunto de Mandelbrot</p>
      <div className="relative mx-auto mt-3 w-full max-w-md overflow-hidden rounded-2xl bg-fundo">
        <canvas ref={ref} width={W} height={H} className="block w-full" role="img" aria-label="Imagem do conjunto de Mandelbrot" />
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx={mx} cy={my} r={4} fill="none" stroke="var(--color-coral)" strokeWidth="2" />
          <circle cx={mx} cy={my} r={1.2} fill="var(--color-coral)" />
        </svg>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Parte real de c" valor={re} min={-2.2} max={0.8} passo={0.05} aoMudar={setRe} />
        <Deslizante rotulo="Parte imaginária de c" valor={im} min={-1} max={1} passo={0.05} aoMudar={setIm} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        c = {br(re, 2)} {im < 0 ? '−' : '+'} {br(Math.abs(im), 2)}i. Tamanhos dos primeiros valores de z: {orb.map((v) => br(v, 2)).join(' → ')}
        {escapou > 0 ? <>… <strong>passou de 2 no passo {escapou}</strong>: fora do conjunto (cor clara).</> : <>… <strong>continua pequeno</strong> depois de 40 passos: dentro do conjunto (cor escura).</>}
      </p>
    </div>
  )
}
