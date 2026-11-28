import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Balanço de água simplificado de um dia: o que entra (bebida + comida + metabolismo) tem que sair (urina + suor + respiração + fezes).
// Os rins ajustam a urina pelo ADH. Valores aproximados para um adulto.
export default function AguaEUrina() {
  const [bebe, setBebe] = useState(1.5)
  const [suor, setSuor] = useState(0.5)
  const entra = bebe + 1.0 // comida (~0,7 L) + água do metabolismo (~0,3 L)
  const outrasSaidas = suor + 0.4 + 0.1 // suor + respiração + fezes
  const urina = Math.max(0.5, entra - outrasSaidas)
  const desidratado = entra - outrasSaidas < 0.5
  const adh = urina < 0.9 ? 'alto' : urina < 2 ? 'médio' : 'baixo'
  const cores = [15, 35, 60, 95].map((p) => `color-mix(in srgb, var(--color-amarelo-escuro) ${p}%, white)`)
  const cor = urina >= 2 ? cores[0] : urina >= 1.3 ? cores[1] : urina >= 0.8 ? cores[2] : cores[3]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto você bebe, quanto você faz de xixi</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Água e bebidas no dia (L)" valor={bebe} min={0.5} max={4} passo={0.5} aoMudar={setBebe} />
        <Deslizante rotulo="Suor no dia (L)" valor={suor} min={0.5} max={3} passo={0.5} aoMudar={setSuor} />
      </div>
      <div className="mt-3 flex items-center gap-4">
        <svg viewBox="0 0 60 80" className="h-24 w-auto" role="img" aria-label="Copo com a cor da urina">
          <path d="M8 6 L52 6 L46 76 L14 76 Z" fill={cor} stroke="var(--color-borda)" strokeWidth={2} />
        </svg>
        <p className="text-sm">
          Urina no dia: <strong>{urina.toFixed(1).replace('.', ',')} L</strong><br />
          ADH (hormônio que guarda água): <strong>{adh}</strong>
        </p>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {desidratado
          ? 'Está saindo mais água do que entrando. O ADH está no máximo, os rins devolvem quase toda a água ao sangue, a urina fica escura e pouca, e mesmo assim falta água: é desidratação. Beba água!'
          : adh === 'baixo'
            ? 'Sobra água no corpo: o ADH baixa, os rins devolvem menos água e a urina sai clara e em maior quantidade.'
            : 'Os rins equilibram a conta: tudo o que entra sai, e a urina fica amarelo-clara.'}{' '}
        Valores aproximados para um adulto.
      </p>
    </div>
  )
}
