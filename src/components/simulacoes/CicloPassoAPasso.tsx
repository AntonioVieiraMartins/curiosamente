import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Ciclo trigonométrico: o ponto gira e as sombras dele nos eixos são o cosseno e o seno
export default function CicloPassoAPasso() {
  const [graus, setGraus] = useState(40)
  const a = (graus * Math.PI) / 180
  const cx = 110
  const cy = 100
  const R = 80
  const px = cx + R * Math.cos(a)
  const py = cy - R * Math.sin(a)
  const q = graus < 90 ? 1 : graus < 180 ? 2 : graus < 270 ? 3 : 4
  const s = Math.sin(a)
  const c = Math.cos(a)
  const sinal = (v: number) => (Math.abs(v) < 0.0005 ? 'zero' : v > 0 ? 'positivo' : 'negativo')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O ciclo trigonométrico (raio 1)</p>
      <svg viewBox="0 0 220 200" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Ponto no ciclo trigonométrico a ${graus} graus, no quadrante ${q}`}>
        <line x1={10} y1={cy} x2={210} y2={cy} stroke="var(--color-texto)" strokeOpacity="0.5" />
        <line x1={cx} y1={10} x2={cx} y2={190} stroke="var(--color-texto)" strokeOpacity="0.5" />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--color-texto)" strokeOpacity="0.6" strokeWidth="1.5" />
        <path d={`M${cx + 18},${cy} A18,18 0 ${graus > 180 ? 1 : 0} 0 ${cx + 18 * Math.cos(a)},${cy - 18 * Math.sin(a)}`} fill="none" stroke="var(--color-amarelo-escuro)" strokeWidth="2" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="var(--color-texto)" strokeWidth="1.5" />
        <line x1={px} y1={cy} x2={px} y2={py} stroke="var(--color-coral)" strokeWidth="3" />
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke="var(--color-azul)" strokeWidth="3" />
        <circle cx={px} cy={py} r={5} fill="var(--color-texto)" />
        <text x={200} y={cy - 4} fontSize="8" textAnchor="end" fill="var(--color-suave)">cos</text>
        <text x={cx + 4} y={18} fontSize="8" fill="var(--color-suave)">sen</text>
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Ângulo (graus)" valor={graus} min={0} max={360} passo={5} aoMudar={setGraus} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Quadrante <strong>{q}</strong>. Cosseno (azul, horizontal) = <strong>{br(c, 3)}</strong> ({sinal(c)}). Seno (vermelho, vertical) = <strong>{br(s, 3)}</strong> ({sinal(s)}).
      </p>
    </div>
  )
}
