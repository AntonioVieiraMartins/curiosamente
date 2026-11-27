import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { cientifica } from '../../lib/escalas'

// Tempo = distância ÷ velocidade. A luz anda cerca de 3 × 10⁸ m/s (valor arredondado).
const c = 3e8
const destinos = [
  { nome: 'Da Terra à Lua', m: 3.84e8 },
  { nome: 'Do Sol à Terra', m: 1.5e11 },
  { nome: 'Do Sol a Júpiter', m: 7.8e11 },
  { nome: 'Do Sol a Netuno', m: 4.5e12 },
  { nome: 'Até Próxima Centauri', m: 4.0e16 },
]

function formatar(s: number) {
  if (s < 60) return `${s.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} segundos`
  if (s < 3600) return `${(s / 60).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} minutos`
  if (s < 86400) return `${(s / 3600).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} horas`
  if (s < 3.15e7) return `${(s / 86400).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} dias`
  return `${(s / 3.156e7).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} anos`
}

export default function TempoDeLuz() {
  const [i, setI] = useState(1)
  const d = destinos[i]
  const s = d.m / c
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto tempo a luz leva?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {destinos.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} aria-pressed={k === i}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${k === i ? 'border-amarelo bg-amarelo/30' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Distância: <strong>{cientifica(d.m, 2)} m</strong>. Velocidade da luz: 3 × 10⁸ m/s.
        {' '}Tempo = {cientifica(d.m, 2)} ÷ (3 × 10⁸) = {cientifica(s, 2)} s, ou cerca de <strong>{formatar(s)}</strong>.
      </p>
    </div>
  )
}
