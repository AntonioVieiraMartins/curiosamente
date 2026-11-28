import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Fototropismo: a auxina migra para o lado escuro do caule, que cresce mais e faz o caule curvar para a luz.
// Se a ponta for coberta (como no experimento de Darwin), a curva não acontece.
const LADOS = ['esquerda', 'cima', 'direita'] as const
type Lado = (typeof LADOS)[number]

export default function CauleQueSegueALuz() {
  const [luz, setLuz] = useState<Lado>('direita')
  const [tampa, setTampa] = useState(false)
  const [dias, setDias] = useState(0)
  const sentido = luz === 'direita' ? 1 : luz === 'esquerda' ? -1 : 0
  const curva = tampa ? 0 : sentido * Math.min(dias, 4) * 10
  const altura = 40 + Math.min(dias, 4) * 12
  const topoX = 150 + curva
  const topoY = 120 - altura
  const sol = luz === 'direita' ? { x: 270, y: 50 } : luz === 'esquerda' ? { x: 30, y: 50 } : { x: 150, y: 14 }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O caule que procura a luz</p>
      <svg viewBox="0 0 300 140" className="mt-3 h-auto w-full" role="img" aria-label={`Broto com luz vinda da ${luz}, depois de ${dias} dias`}>
        <circle cx={sol.x} cy={sol.y} r={12} fill="var(--color-amarelo)" stroke="var(--color-amarelo-escuro)" />
        <rect x={100} y={120} width={100} height={16} rx={4} fill="var(--color-fundo)" stroke="var(--color-borda)" />
        <path d={`M150 120 Q 150 ${120 - altura / 2} ${topoX} ${topoY}`} fill="none" stroke="var(--color-verde)" strokeWidth={6} strokeLinecap="round" />
        {tampa && <rect x={topoX - 7} y={topoY - 10} width={14} height={12} rx={3} fill="var(--color-texto)" />}
        {!tampa && sentido !== 0 && dias > 0 && <circle cx={150 - sentido * 4} cy={120 - altura / 2} r={4} fill="var(--color-coral)" />}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="De onde vem a luz">
        {LADOS.map((l) => (
          <button key={l} type="button" aria-pressed={l === luz} onClick={() => { setLuz(l); setDias(0) }} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${l === luz ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Luz da {l}</button>
        ))}
      </div>
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={tampa} onChange={(e) => { setTampa(e.target.checked); setDias(0) }} className="h-5 w-5 accent-[var(--color-azul)]" />
        Cobrir a ponta do broto com uma tampinha escura
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => setDias((d) => Math.min(4, d + 1))} className="min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">Passar 1 dia</button>
        <button type="button" onClick={() => setDias(0)} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Dia {dias}.{' '}
        {dias === 0 ? 'Escolha de onde vem a luz e passe os dias.' : tampa ? 'Com a ponta coberta, o broto cresce para cima, mas não se curva: é a ponta que percebe a luz, como Charles e Francis Darwin mostraram em 1880.' : sentido === 0 ? 'Com a luz bem em cima, a auxina fica igual dos dois lados, e o caule cresce reto.' : <>A auxina (ponto vermelho) vai para o lado <strong>sem luz</strong>. Esse lado cresce mais depressa e empurra o caule na direção da luz: é o <strong>fototropismo</strong>.</>}
      </p>
    </div>
  )
}
