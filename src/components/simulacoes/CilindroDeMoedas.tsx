import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Cilindro = pilha de discos: área do círculo vezes a altura
export default function CilindroDeMoedas() {
  const [r, setR] = useState(3)
  const [h, setH] = useState(5)
  const base = Math.PI * r * r
  const rx = 10 + r * 9
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pilha de moedas</p>
      <svg viewBox="0 0 300 170" className="mt-3 w-full" role="img" aria-label={`Cilindro de raio ${r} e altura ${h}`}>
        {Array.from({ length: h }).map((_, k) => (
          <ellipse key={k} cx={150} cy={150 - k * 12} rx={rx} ry={rx / 3.5} fill="var(--color-amarelo)" opacity={0.85} stroke="var(--color-texto)" strokeWidth={0.6} />
        ))}
        <text x={20} y={20} fontSize="11" fill="var(--color-suave)">{h} moedas empilhadas</text>
      </svg>
      <Deslizante rotulo="Raio da base" valor={r} min={1} max={6} passo={1} aoMudar={setR} />
      <Deslizante rotulo="Altura (moedas)" valor={h} min={1} max={10} passo={1} aoMudar={setH} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Área da base = π · {r}² ≈ {base.toFixed(2).replace('.', ',')}. Volume = {base.toFixed(2).replace('.', ',')} × {h} ≈ <strong>{(base * h).toFixed(1).replace('.', ',')}</strong>.
        {r > 1 && ' Dobrar o raio quadruplica o volume.'}
      </p>
    </div>
  )
}
