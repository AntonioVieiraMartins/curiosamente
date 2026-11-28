import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Curva ilustrativa: a melatonina sobe umas 2 horas antes de dormir, se o ambiente estiver escuro; luz forte (telas) a segura baixa.
export default function RitmoDaMelatonina() {
  const [hora, setHora] = useState(22)
  const [tela, setTela] = useState(false)
  // nível base: alto entre 22h e 6h, com subida a partir das 20h
  const base = (h: number) => {
    const x = (h + 24 - 20) % 24 // horas desde as 20h
    if (x <= 3) return x / 3
    if (x <= 10) return 1
    if (x <= 12) return 1 - (x - 10) / 2
    return 0
  }
  const nivel = (h: number) => base(h) * (tela && ((h + 24 - 20) % 24) <= 4 ? 0.3 : 1)
  const pts = Array.from({ length: 49 }, (_, k) => {
    const h = (12 + k / 2) % 24
    return `${20 + (k / 48) * 280},${120 - nivel(h) * 100}`
  }).join(' ')
  const xHora = 20 + (((hora - 12 + 24) % 24) / 24) * 280
  const agora = nivel(hora)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Melatonina: o hormônio do escuro</p>
      <svg viewBox="0 0 310 140" className="mt-3 h-auto w-full" role="img" aria-label="Nível de melatonina do meio-dia ao meio-dia seguinte">
        <line x1={20} y1={120} x2={300} y2={120} stroke="var(--color-borda)" />
        <polyline points={pts} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        <line x1={xHora} y1={15} x2={xHora} y2={120} stroke="var(--color-coral)" strokeDasharray="3 3" />
        <text x={20} y={134} fontSize={10} fill="var(--color-suave)">12h</text>
        <text x={160} y={134} fontSize={10} textAnchor="middle" fill="var(--color-suave)">0h</text>
        <text x={300} y={134} fontSize={10} textAnchor="end" fill="var(--color-suave)">12h</text>
      </svg>
      <Deslizante rotulo="Hora do dia" valor={hora} min={0} max={23} aoMudar={setHora} />
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={tela} onChange={(e) => setTela(e.target.checked)} className="h-5 w-5 accent-[var(--color-coral)]" />
        Celular com tela clara das 20h à meia-noite
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Às {hora}h, a melatonina está em <strong>{Math.round(agora * 100)}%</strong> do máximo.{' '}
        {tela ? 'A luz da tela avisa a glândula pineal de que "ainda é dia", e a subida da melatonina atrasa: o sono demora a chegar.' : 'No escuro, a glândula pineal solta melatonina à noite, e o sono vem mais fácil.'} Curva ilustrativa.
      </p>
    </div>
  )
}
