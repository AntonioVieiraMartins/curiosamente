import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Solubilidade em gramas por 100 g de água (valores de tabela, arredondados), de 0 a 100 °C de 20 em 20.
const DADOS = {
  'Nitrato de potássio (KNO₃)': [13, 32, 64, 110, 169, 246],
  'Cloreto de sódio (NaCl)': [36, 36, 37, 37, 38, 40],
}
type Nome = keyof typeof DADOS
const interp = (v: number[], t: number) => {
  const i = Math.min(4, Math.floor(t / 20))
  const f = (t - i * 20) / 20
  return v[i] + (v[i + 1] - v[i]) * f
}

export default function CurvaDeSolubilidade() {
  const [nome, setNome] = useState<Nome>('Nitrato de potássio (KNO₃)')
  const [temp, setTemp] = useState(40)
  const [soluto, setSoluto] = useState(50)
  const limite = interp(DADOS[nome], temp)
  const sobra = Math.max(0, soluto - limite)
  const estado = soluto < limite - 0.5 ? 'insaturada' : soluto <= limite + 0.5 ? 'saturada (no limite)' : 'saturada, com corpo de fundo'
  const X = (t: number) => 25 + (t / 100) * 270
  const Y = (g: number) => 125 - (g / 250) * 115
  const curva = (v: number[]) => Array.from({ length: 51 }, (_, k) => k * 2).map((t) => `${X(t)},${Y(interp(v, t))}`).join(' ')
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto sal cabe em 100 g de água?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Substância">
        {(Object.keys(DADOS) as Nome[]).map((n) => (
          <button key={n} type="button" aria-pressed={n === nome} onClick={() => setNome(n)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${n === nome ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{n}</button>
        ))}
      </div>
      <svg viewBox="0 0 310 140" className="mt-3 h-auto w-full" role="img" aria-label="Curvas de solubilidade com o ponto escolhido">
        <line x1={25} y1={125} x2={300} y2={125} stroke="var(--color-borda)" />
        <line x1={25} y1={10} x2={25} y2={125} stroke="var(--color-borda)" />
        {(Object.keys(DADOS) as Nome[]).map((n) => (
          <polyline key={n} points={curva(DADOS[n])} fill="none" stroke={n === nome ? 'var(--color-azul)' : 'var(--color-borda)'} strokeWidth={n === nome ? 2.5 : 1.5} />
        ))}
        <circle cx={X(temp)} cy={Y(Math.min(250, soluto))} r={5} fill={sobra > 0 ? 'var(--color-coral)' : 'var(--color-verde)'} />
        <text x={298} y={137} fontSize={10} textAnchor="end" fill="var(--color-suave)">100 °C</text>
        <text x={28} y={18} fontSize={10} fill="var(--color-suave)">g por 100 g de água</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Temperatura (°C)" valor={temp} min={0} max={100} passo={10} aoMudar={setTemp} />
        <Deslizante rotulo="Sal colocado (g)" valor={soluto} min={10} max={240} passo={10} aoMudar={setSoluto} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A {temp} °C, cabem cerca de <strong>{limite.toFixed(0)} g</strong> em 100 g de água. Com {soluto} g, a solução fica <strong>{estado}</strong>{sobra > 0 ? `: sobram uns ${sobra.toFixed(0)} g no fundo do copo` : ''}. Repare que o KNO₃ dissolve muito mais no quente, e o sal de cozinha quase não muda. Valores de tabela, arredondados.
      </p>
    </div>
  )
}
