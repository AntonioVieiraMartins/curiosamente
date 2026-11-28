import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Modelo ilustrativo da glicose no sangue ao longo de 6 horas depois de uma refeição.
// Com insulina normal, a glicose volta a ~90 mg/dL; sem insulina (diabetes tipo 1 sem tratamento), fica alta.
const HORAS = 6
function curva(refeicao: number, insulina: number) {
  const pts: number[] = []
  let g = 90
  let absorvendo = refeicao
  for (let k = 0; k <= HORAS * 12; k++) {
    pts.push(g)
    const entra = absorvendo * 0.06
    absorvendo -= entra
    const sai = insulina * 0.05 * Math.max(0, g - 90) + 0.004 * Math.max(0, g - 70)
    g = g + entra - sai
  }
  return pts
}

export default function GlicemiaEInsulina() {
  const [refeicao, setRefeicao] = useState(120)
  const [insulina, setInsulina] = useState(1)
  const pts = curva(refeicao, insulina)
  const pico = Math.max(...pts)
  const final = pts[pts.length - 1]
  const Y = (g: number) => 130 - ((g - 60) / 260) * 120
  const linha = pts.map((g, k) => `${25 + (k / (pts.length - 1)) * 275},${Math.max(8, Y(g))}`).join(' ')
  const nomesRef = [['Lanche leve', 60], ['Almoço', 120], ['Muito doce', 200]] as const
  const nomesIns = [['Sem insulina', 0], ['Pouca (resistência)', 0.35], ['Normal', 1]] as const
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Glicose no sangue depois de comer</p>
      <svg viewBox="0 0 310 140" className="mt-3 h-auto w-full" role="img" aria-label="Glicose no sangue ao longo de 6 horas">
        <rect x={25} y={Y(140)} width={275} height={Y(70) - Y(140)} fill="color-mix(in srgb, var(--color-verde) 14%, white)" />
        <line x1={25} y1={130} x2={300} y2={130} stroke="var(--color-borda)" />
        <polyline points={linha} fill="none" stroke="var(--color-coral)" strokeWidth={2.5} />
        <text x={28} y={Y(140) - 3} fontSize={10} fill="var(--color-verde)">faixa normal</text>
        <text x={298} y={139} fontSize={10} textAnchor="end" fill="var(--color-suave)">6 horas</text>
      </svg>
      <p className="mt-2 text-sm font-semibold">Refeição</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Refeição">
        {nomesRef.map(([n, v]) => (
          <button key={n} type="button" aria-pressed={refeicao === v} onClick={() => setRefeicao(v)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${refeicao === v ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{n}</button>
        ))}
      </div>
      <p className="mt-2 text-sm font-semibold">Insulina do pâncreas</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Insulina">
        {nomesIns.map(([n, v]) => (
          <button key={n} type="button" aria-pressed={insulina === v} onClick={() => setInsulina(v)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${insulina === v ? 'border-verde bg-verde text-white' : 'border-borda bg-superficie'}`}>{n}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Pico de cerca de <strong>{pico.toFixed(0)} mg/dL</strong>; depois de 6 horas, <strong>{final.toFixed(0)} mg/dL</strong>.{' '}
        {insulina === 1 ? 'A insulina faz as células pegarem a glicose, e o nível volta à faixa normal.' : insulina === 0 ? 'Sem insulina, as células não conseguem pegar a glicose: ela fica alta no sangue, como no diabetes tipo 1 sem tratamento.' : 'Com as células respondendo mal à insulina, a glicose demora a cair, como no diabetes tipo 2.'} Modelo ilustrativo.
      </p>
    </div>
  )
}
