import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Desvio padrão passo a passo: distância de cada valor à média, ao quadrado, média dos quadrados, raiz
const BASE = [-3, -1, -1, -1, 0, 0, 2, 4] // desvios do exemplo clássico 2,4,4,4,5,5,7,9 (média 5)
const br = (n: number, c = 2) => n.toFixed(c).replace('.', ',')

export default function DesvioPassoAPasso() {
  const [k, setK] = useState(10) // espalhamento em décimos: 10 = 1,0×
  const f = k / 10
  const dados = BASE.map((d) => 5 + d * f)
  const media = dados.reduce((a, b) => a + b, 0) / dados.length
  const quad = dados.map((v) => (v - media) ** 2)
  const variancia = quad.reduce((a, b) => a + b, 0) / dados.length
  const dp = Math.sqrt(variancia)
  const x = (v: number) => 20 + ((v - 0) / 12) * 260

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto os dados se afastam da média</p>
      <div className="mt-3"><Deslizante rotulo="Espalhamento (1,0 = original)" valor={f} min={0} max={2} passo={0.1} aoMudar={(v) => setK(Math.round(v * 10))} /></div>
      <svg viewBox="0 0 300 70" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Valores numa reta, com a média marcada">
        <line x1={20} y1={45} x2={280} y2={45} stroke="var(--color-borda)" strokeWidth={2} />
        {dados.map((v, i) => <line key={i} x1={x(v)} y1={45} x2={x(media)} y2={45} stroke="var(--color-coral)" strokeWidth={1} opacity={0.5} />)}
        {dados.map((v, i) => <circle key={i} cx={x(v)} cy={45 - (i % 2) * 8} r={4.5} fill="var(--color-azul)" />)}
        <line x1={x(media)} y1={10} x2={x(media)} y2={60} stroke="var(--color-verde)" strokeWidth={2.5} />
        <text x={x(media) + 4} y={14} fontSize={9} fill="var(--color-verde)">média {br(media, 1)}</text>
      </svg>
      <div className="mt-3 overflow-x-auto rounded-2xl bg-fundo p-3 text-sm">
        <table className="w-full text-center">
          <thead><tr className="text-suave"><th>valor</th><th>desvio</th><th>desvio²</th></tr></thead>
          <tbody>
            {dados.map((v, i) => <tr key={i}><td>{br(v, 1)}</td><td>{br(v - media, 1)}</td><td>{br(quad[i], 2)}</td></tr>)}
          </tbody>
        </table>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Variância = média dos desvios² = <strong>{br(variancia)}</strong>. Desvio padrão = √variância = <strong>{br(dp)}</strong>. Com espalhamento 0, todos valem a média e o desvio padrão é 0.
      </p>
    </div>
  )
}
