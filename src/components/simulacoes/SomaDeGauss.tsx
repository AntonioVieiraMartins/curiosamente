import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Dois triângulos de bolinhas (1 + 2 + ... + n) formam um retângulo n por n+1
export default function SomaDeGauss() {
  const [n, setN] = useState(6)
  const soma = (n * (n + 1)) / 2
  const r = Math.min(10, 150 / (n + 1))
  const bolinhas = []
  for (let linha = 0; linha < n; linha++) {
    for (let col = 0; col <= n; col++) {
      const azul = col <= linha
      bolinhas.push(
        <circle key={`${linha}-${col}`} cx={20 + col * 2 * r + r} cy={12 + linha * 2 * r + r} r={r * 0.8}
          fill={azul ? 'var(--color-azul)' : 'var(--color-coral)'} opacity="0.7" />,
      )
    }
  }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A soma de Gauss</p>
      <svg viewBox="0 0 320 190" className="mx-auto mt-3 w-full max-w-[340px]" role="img" aria-label={`Triângulo azul de ${soma} bolinhas completado por um triângulo coral até formar um retângulo ${n} por ${n + 1}`}>
        {bolinhas}
      </svg>
      <Deslizante rotulo="Somar de 1 até" valor={n} min={2} max={12} passo={1} aoMudar={setN} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Azul: 1 + 2 + … + {n}. Coral: a mesma soma, de cabeça para baixo. Juntas formam um retângulo de {n} por {n + 1} = {n * (n + 1)} bolinhas. Cada cor tem a metade: <strong>{soma}</strong>.
      </p>
    </div>
  )
}
