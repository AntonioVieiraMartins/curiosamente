import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Modelo ilustrativo da camada de ozônio (índice 100 = antes dos CFCs).
// O cloro dos CFCs se acumula na estratosfera e some devagar (décadas); a camada responde ao cloro.
const ANOS = Array.from({ length: 121 }, (_, k) => 1960 + k) // 1960 a 2080

function cloro(ano: number, montreal: boolean) {
  const emissao = (a: number) => {
    if (a < 1960) return 0
    if (!montreal || a < 1989) return Math.min(1, (a - 1960) / 28)
    return Math.max(0, 1 - (a - 1989) / 8)
  }
  let c = 0
  for (let a = 1960; a <= ano; a++) c = c * 0.98 + emissao(a) * 0.05
  return c
}

export default function OzonioECfc() {
  const [montreal, setMontreal] = useState(true)
  const [ano, setAno] = useState(2000)
  const indice = (a: number) => 100 - cloro(a, montreal) * 28
  const X = (a: number) => 20 + ((a - 1960) / 120) * 270
  const Y = (v: number) => 110 - ((v - 40) / 65) * 100
  const pts = ANOS.map((a) => `${X(a)},${Y(Math.max(40, indice(a)))}`).join(' ')
  const agora = indice(ano)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A camada de ozônio e o Protocolo de Montreal</p>
      <svg viewBox="0 0 300 125" className="mt-3 h-auto w-full" role="img" aria-label={`Índice da camada de ozônio em ${ano}: ${Math.round(agora)}`}>
        <line x1={20} y1={Y(100)} x2={290} y2={Y(100)} stroke="var(--color-borda)" strokeDasharray="3 3" />
        <polyline points={pts} fill="none" stroke={montreal ? 'var(--color-verde)' : 'var(--color-coral)'} strokeWidth={2.5} />
        <line x1={X(1987)} y1={10} x2={X(1987)} y2={112} stroke="var(--color-suave)" strokeDasharray="2 3" />
        <line x1={X(ano)} y1={10} x2={X(ano)} y2={112} stroke="var(--color-texto)" />
        <text x={X(1987) + 3} y={20} fontSize={9} fill="var(--color-suave)">1987</text>
        <text x={22} y={122} fontSize={9} fill="var(--color-suave)">1960</text>
        <text x={290} y={122} fontSize={9} textAnchor="end" fill="var(--color-suave)">2080</text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" aria-pressed={montreal} onClick={() => setMontreal(true)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${montreal ? 'border-verde bg-verde text-white' : 'border-borda bg-superficie'}`}>Com o Protocolo de Montreal</button>
        <button type="button" aria-pressed={!montreal} onClick={() => setMontreal(false)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${!montreal ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie'}`}>Sem acordo (CFCs para sempre)</button>
      </div>
      <label className="mt-2 block text-sm font-semibold">Ano: {ano}
        <input type="range" min={1960} max={2080} step={5} value={ano} onChange={(e) => setAno(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-azul)]" />
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Em {ano}, a camada está em <strong>{Math.round(agora)}</strong> (100 = antes dos CFCs). {montreal ? 'Com o acordo, os CFCs foram banidos. O cloro que já estava lá em cima demora décadas para sumir, por isso a recuperação é lenta, mas acontece.' : 'Sem o acordo, o cloro continuaria se acumulando e a camada seguiria afinando.'} Modelo ilustrativo; a recuperação real é acompanhada por medições de satélite.
      </p>
    </div>
  )
}
