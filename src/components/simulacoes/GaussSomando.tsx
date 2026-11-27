import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Soma de 1 a n: a escada (coral) mais uma escada igual virada (azul) forma um retângulo n × (n + 1)
export default function GaussSomando() {
  const [n, setN] = useState(10)
  const lado = 260 / (n + 1)
  const alto = Math.min(lado, 190 / n)
  const total = (n * (n + 1)) / 2

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A soma de 1 até n, do jeito do Gauss</p>
      <svg viewBox="0 0 300 210" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Retângulo de ${n} por ${n + 1} quadradinhos, metade escada coral e metade azul`}>
        {Array.from({ length: n }, (_, linha) =>
          Array.from({ length: n + 1 }, (_, col) => {
            const escada = col <= linha // a linha i tem i + 1 quadradinhos coral
            return <rect key={`${linha}-${col}`} x={20 + col * lado} y={10 + linha * alto} width={lado - 0.8} height={alto - 0.8} fill={escada ? 'var(--color-coral)' : 'var(--color-azul)'} fillOpacity={escada ? 0.85 : 0.45} />
          }),
        )}
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="n (soma de 1 até n)" valor={n} min={2} max={30} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A escada coral é a soma 1 + 2 + ... + {n}. Juntando outra escada igual (azul), sobra um retângulo de {n} por {n + 1}, com {n * (n + 1)} quadradinhos. A soma é a metade: {n} × {n + 1} ÷ 2 = <strong>{total.toLocaleString('pt-BR')}</strong>.
      </p>
    </div>
  )
}
