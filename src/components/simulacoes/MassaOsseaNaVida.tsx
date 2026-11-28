import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Curva ilustrativa de massa óssea (% do pico médio) ao longo da vida.
// O pico vem por volta dos 30 anos; depois cai devagar, e mais rápido nas mulheres depois da menopausa.
const LIMIAR = 70 // abaixo disso, risco alto de osteoporose (ilustrativo)
function massa(idade: number, bonus: number, mulher: boolean) {
  const pico = 100 + bonus
  if (idade <= 30) return 20 + (pico - 20) * Math.min(1, idade / 25) ** 1.4
  let m = pico - 0.4 * (idade - 30)
  if (mulher && idade > 50) m -= 1.0 * Math.min(idade - 50, 10) + 0.3 * Math.max(0, idade - 60)
  return m
}

export default function MassaOsseaNaVida() {
  const [ativo, setAtivo] = useState(false)
  const [mulher, setMulher] = useState(true)
  const bonus = ativo ? 10 : 0
  const X = (i: number) => 20 + (i / 90) * 280
  const Y = (m: number) => 120 - ((m - 10) / 110) * 110
  const pts = Array.from({ length: 91 }, (_, i) => `${X(i)},${Y(massa(i, bonus, mulher))}`).join(' ')
  const idadeLimiar = Array.from({ length: 91 }, (_, i) => i).find((i) => i > 30 && massa(i, bonus, mulher) < LIMIAR)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O "banco de osso" ao longo da vida</p>
      <svg viewBox="0 0 310 135" className="mt-3 h-auto w-full" role="img" aria-label="Massa óssea do nascimento aos 90 anos">
        <rect x={20} y={Y(LIMIAR)} width={280} height={120 - Y(LIMIAR)} fill="color-mix(in srgb, var(--color-coral) 12%, white)" />
        <line x1={20} y1={120} x2={300} y2={120} stroke="var(--color-borda)" />
        <polyline points={pts} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        <text x={24} y={Y(LIMIAR) + 12} fontSize={10} fill="var(--color-coral)">risco de osteoporose</text>
        <text x={X(30)} y={133} fontSize={10} textAnchor="middle" fill="var(--color-suave)">30</text>
        <text x={X(90)} y={133} fontSize={10} textAnchor="end" fill="var(--color-suave)">90 anos</text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" aria-pressed={mulher} onClick={() => setMulher(true)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${mulher ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Mulher</button>
        <button type="button" aria-pressed={!mulher} onClick={() => setMulher(false)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${!mulher ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Homem</button>
      </div>
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={ativo} onChange={(e) => setAtivo(e.target.checked)} className="h-5 w-5 accent-[var(--color-verde)]" />
        Na infância e na adolescência: exercícios com impacto, cálcio, vitamina D e sol
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O pico do "banco de osso" vem perto dos <strong>30 anos</strong>. {idadeLimiar ? <>Nesta curva, a massa entra na faixa de risco perto dos <strong>{idadeLimiar} anos</strong>.</> : 'Nesta curva, a massa não chega à faixa de risco antes dos 90 anos.'}{' '}
        {ativo ? 'Quem "deposita" mais osso quando jovem tem mais reserva para gastar depois.' : 'Marque a opção e veja como cuidar dos ossos cedo adia o problema.'}{' '}
        {mulher ? 'Depois da menopausa, a queda do estrogênio acelera a perda.' : ''} Curva ilustrativa.
      </p>
    </div>
  )
}
