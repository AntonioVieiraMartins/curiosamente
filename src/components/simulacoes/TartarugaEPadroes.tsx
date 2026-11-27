import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Repetição: "repita n vezes: ande e gire". Com poucos comandos, o laço desenha polígonos e estrelas.
export default function TartarugaEPadroes() {
  const [n, setN] = useState(5)
  const [ang, setAng] = useState(144)
  const lado = 60
  let x = 0
  let y = 0
  let dir = 0
  const pts: [number, number][] = [[0, 0]]
  for (let i = 0; i < n; i++) {
    x += lado * Math.cos((dir * Math.PI) / 180)
    y += lado * Math.sin((dir * Math.PI) / 180)
    dir += ang
    pts.push([x, y])
  }
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2
  const k = Math.min(1, 80 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1) * 1.6)
  const d = pts.map(([a, b], i) => `${i ? 'L' : 'M'}${(150 + (a - cx) * k).toFixed(1)},${(95 - (b - cy) * k).toFixed(1)}`).join('')
  const voltas = (n * ang) / 360
  const fecha = Math.abs(x) < 1e-6 && Math.abs(y) < 1e-6

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Um laço que desenha</p>
      <p className="mt-2 rounded-xl bg-fundo p-3 font-mono text-sm">repita {n} vezes:<br />&nbsp;&nbsp;ande para a frente 60<br />&nbsp;&nbsp;gire {ang}°</p>
      <svg viewBox="0 0 300 190" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Figura desenhada por ${n} repetições com giro de ${ang} graus`}>
        <path d={d} fill="var(--color-azul)" fillOpacity={0.1} stroke="var(--color-azul)" strokeWidth={2} strokeLinejoin="round" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Repetições" valor={n} min={3} max={40} aoMudar={setN} />
        <Deslizante rotulo="Ângulo de giro (°)" valor={ang} min={10} max={180} aoMudar={setAng} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fecha ? `A figura fechou: ${n} giros de ${ang}° somam ${n * ang}°, ou ${voltas.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} volta(s) completa(s).` : `A figura ainda não fechou: ${n * ang}° não é um número exato de voltas (360° cada).`} Experimente 5 repetições com 144° (estrela), 6 com 60° (hexágono), 36 com 10° (quase um círculo).
      </p>
    </div>
  )
}
