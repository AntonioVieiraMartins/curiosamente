import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Velocidade de crescimento média aproximada (cm por ano) dos 2 aos 18 anos.
// O pico do estirão vem perto dos 12 anos nas meninas e dos 14 nos meninos.
const vel = (idade: number, pico: number, alturaPico: number) => {
  const base = 5.5 * Math.exp(-(idade - 2) / 6) + 1
  const estirao = alturaPico * Math.exp(-((idade - pico) ** 2) / 2.2)
  const fim = idade > pico + 3 ? Math.max(0, 1 - (idade - pico - 3) / 2) : 1
  return (base + estirao) * fim
}
const meninas = (i: number) => vel(i, 12, 5.5)
const meninos = (i: number) => vel(i, 14, 6.5)

export default function EstiraoDeCrescimento() {
  const [idade, setIdade] = useState(12)
  const X = (i: number) => 20 + ((i - 2) / 16) * 280
  const Y = (v: number) => 115 - (v / 12) * 100
  const pts = (f: (i: number) => number) => Array.from({ length: 65 }, (_, k) => 2 + k / 4).map((i) => `${X(i)},${Y(f(i))}`).join(' ')
  const a = meninas(idade)
  const o = meninos(idade)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantos centímetros se cresce por ano</p>
      <svg viewBox="0 0 310 135" className="mt-3 h-auto w-full" role="img" aria-label="Velocidade de crescimento de meninas e meninos dos 2 aos 18 anos">
        <line x1={20} y1={115} x2={300} y2={115} stroke="var(--color-borda)" />
        <polyline points={pts(meninas)} fill="none" stroke="var(--color-coral)" strokeWidth={2.5} />
        <polyline points={pts(meninos)} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        <line x1={X(idade)} y1={10} x2={X(idade)} y2={115} stroke="var(--color-texto)" strokeDasharray="3 3" />
        <text x={24} y={130} fontSize={10} fill="var(--color-suave)">2 anos</text>
        <text x={300} y={130} fontSize={10} textAnchor="end" fill="var(--color-suave)">18 anos</text>
        <text x={200} y={20} fontSize={10} fill="var(--color-coral)">meninas</text>
        <text x={250} y={20} fontSize={10} fill="var(--color-azul)">meninos</text>
      </svg>
      <Deslizante rotulo="Idade (anos)" valor={idade} min={2} max={18} aoMudar={setIdade} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Aos {idade} anos, em média: meninas crescem cerca de <strong>{a.toFixed(1)} cm por ano</strong>; meninos, cerca de <strong>{o.toFixed(1)} cm por ano</strong>.{' '}
        O estirão das meninas costuma vir uns 2 anos antes do dos meninos. Por isso, aos 12 anos, muitas meninas estão mais altas que os colegas. Depois que o estirão termina, as cartilagens de crescimento dos ossos se fecham e a altura para de aumentar. Curvas médias aproximadas; cada pessoa tem o seu tempo.
      </p>
    </div>
  )
}
