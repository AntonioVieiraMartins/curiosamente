import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { br } from './formatoFisica'

// Polígonos regulares iguais em volta de um vértice: só fecham os 360° quando 360 ÷ ângulo interno é inteiro
const CORES = ['var(--color-azul)', 'var(--color-verde)', 'var(--color-amarelo-escuro)', 'var(--color-coral)', 'var(--color-azul-texto)', 'var(--color-verde-escuro)']

export default function PoligonosNoVertice() {
  const [n, setN] = useState(6)
  const alfa = 180 - 360 / n
  const copias = 360 / alfa
  const cabem = Math.floor(copias + 1e-9)
  const exato = Math.abs(copias - Math.round(copias)) < 1e-9
  const lado = n >= 7 ? 38 : 44
  const O = { x: 150, y: 125 }

  const poligono = (j: number) => {
    let d = (j * alfa * Math.PI) / 180
    let x = O.x
    let y = O.y
    const pts = [`${x},${y}`]
    for (let i = 0; i < n - 1; i++) {
      x += lado * Math.cos(d)
      y -= lado * Math.sin(d)
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
      d += (2 * Math.PI) / n
    }
    return pts.join(' ')
  }
  const sobra = 360 - cabem * alfa
  const a0 = (cabem * alfa * Math.PI) / 180
  const raio = 26

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantos polígonos iguais fecham um vértice?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {[3, 4, 5, 6, 7, 8].map((k) => (
          <button key={k} type="button" onClick={() => setN(k)} aria-pressed={n === k} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${n === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>
            {k} lados
          </button>
        ))}
      </div>
      <svg viewBox="0 0 300 250" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`${cabem} polígonos de ${n} lados em volta de um vértice`}>
        {Array.from({ length: cabem }, (_, j) => (
          <polygon key={j} points={poligono(j)} fill={CORES[j % CORES.length]} fillOpacity="0.3" stroke={CORES[j % CORES.length]} strokeWidth="1.5" strokeLinejoin="round" />
        ))}
        {!exato && (
          <path d={`M${O.x},${O.y} L${O.x + raio * Math.cos(a0)},${O.y - raio * Math.sin(a0)} A${raio},${raio} 0 ${sobra > 180 ? 1 : 0} 0 ${O.x + raio},${O.y} Z`} fill="var(--color-coral)" fillOpacity="0.6" />
        )}
        <circle cx={O.x} cy={O.y} r={3} fill="var(--color-texto)" />
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Ângulo interno: <strong>{br(alfa, 1)}°</strong>. 360° ÷ {br(alfa, 1)}° = <strong>{br(copias, 2)}</strong>. {exato ? 'Número inteiro: os polígonos fecham o vértice sem falha nem sobreposição, então cobrem o plano.' : `Não é inteiro: cabem ${cabem} e sobra uma falha de ${br(sobra, 1)}° (em vermelho). Só com esse polígono sozinho, não cobre o plano.`}
      </p>
    </div>
  )
}
