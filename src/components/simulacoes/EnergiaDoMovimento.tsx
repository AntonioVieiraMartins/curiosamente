import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Energia cinética: Ec = ½ · m · v². Dobrar a velocidade quadruplica a energia.
export default function EnergiaDoMovimento() {
  const [m, setM] = useState(1000)
  const [kmh, setKmh] = useState(50)
  const v = kmh / 3.6
  const Ec = 0.5 * m * v * v
  const ref = 0.5 * 1000 * (50 / 3.6) ** 2 // carro de 1000 kg a 50 km/h
  const largura = Math.min((Ec / (ref * 9)) * 240, 240)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Energia cinética: ½ · m · v²</p>
      <svg viewBox="0 0 290 60" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Barra de energia cinética">
        <rect x={20} y={20} width={240} height={18} rx={4} fill="var(--color-borda)" />
        <rect x={20} y={20} width={largura} height={18} rx={4} fill="var(--color-coral)" />
        <text x={20} y={54} fontSize="8" fill="var(--color-suave)">cheia = 9 vezes a energia de um carro de 1.000 kg a 50 km/h</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Massa: ${m} kg`} valor={m} min={100} max={3000} passo={100} cor="azul" aoMudar={setM} />
        <Controle rotulo={`Velocidade: ${kmh} km/h`} valor={kmh} min={10} max={150} passo={10} cor="coral" aoMudar={setKmh} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        v = {br(v)} m/s. Ec = ½ × {m} × {br(v)}² = <strong>{br(Ec / 1000, 0)} kJ</strong> ({br(Ec / ref, 1)} vez(es) a do carro de referência). Dobrar a massa dobra a energia, mas dobrar a velocidade a quadruplica.
      </p>
    </div>
  )
}
