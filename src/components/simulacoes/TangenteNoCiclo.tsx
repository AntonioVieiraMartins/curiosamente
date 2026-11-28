import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// A tangente é a altura onde a reta do ângulo corta a reta vertical x = 1 (o "eixo das tangentes")
export default function TangenteNoCiclo() {
  const [graus, setGraus] = useState(35)
  const a = (graus * Math.PI) / 180
  const cx = 90
  const cy = 110
  const R = 50
  const c = Math.cos(a)
  const s = Math.sin(a)
  const indefinida = Math.abs(c) < 1e-9
  const t = indefinida ? NaN : s / c
  const px = cx + R * c
  const py = cy - R * s
  const xT = cx + R // reta x = 1
  const limite = 2 // só desenha até |tg| ≤ 2 para caber
  const yT = cy - R * Math.max(-limite, Math.min(limite, t))
  const cabe = !indefinida && Math.abs(t) <= limite

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A tangente no ciclo: o eixo das tangentes</p>
      <svg viewBox="0 0 220 220" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Ângulo de ${graus} graus; tangente ${indefinida ? 'não existe' : br(t, 2)}`}>
        <line x1={10} y1={cy} x2={210} y2={cy} stroke="var(--color-texto)" strokeOpacity="0.5" />
        <line x1={cx} y1={10} x2={cx} y2={210} stroke="var(--color-texto)" strokeOpacity="0.5" />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--color-texto)" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1={xT} y1={10} x2={xT} y2={210} stroke="var(--color-verde)" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={xT + 4} y={20} fontSize="8" fill="var(--color-verde)">eixo das tangentes (x = 1)</text>
        {/* reta que passa pela origem e pelo ponto do ângulo, prolongada até o eixo */}
        {!indefinida && <line x1={cx} y1={cy} x2={xT} y2={cy - R * t} stroke="var(--color-texto)" strokeOpacity="0.35" />}
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="var(--color-texto)" strokeWidth="1.5" />
        {cabe && <line x1={xT} y1={cy} x2={xT} y2={yT} stroke="var(--color-verde)" strokeWidth="4" />}
        {cabe && <circle cx={xT} cy={yT} r={4} fill="var(--color-verde)" />}
        <line x1={px} y1={cy} x2={px} y2={py} stroke="var(--color-coral)" strokeWidth="2" />
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke="var(--color-azul)" strokeWidth="2" />
        <circle cx={px} cy={py} r={4} fill="var(--color-texto)" />
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Ângulo (graus)" valor={graus} min={0} max={360} passo={5} aoMudar={setGraus} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        sen = <strong>{br(s, 3)}</strong>, cos = <strong>{br(c, 3)}</strong>.{' '}
        {indefinida
          ? <>A tangente <strong>não existe</strong>: o cosseno é zero, a reta do ângulo fica vertical e nunca encontra o eixo das tangentes.</>
          : <>tg = sen ÷ cos = <strong>{br(t, 3)}</strong>{cabe ? ' (a altura do ponto verde).' : ': o ponto verde fugiu da tela, de tão alto ou baixo.'} {graus > 180 && graus < 360 && graus !== 270 ? 'Repare: a tangente de um ângulo e a dele + 180° são iguais, porque a reta é a mesma.' : ''}</>}
      </p>
    </div>
  )
}
