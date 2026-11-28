import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Dupla troca: os íons trocam de par. Só "acontece de verdade" se formar precipitado, gás ou água.
type Par = { a: string; b: string; resultado: 'precipitado' | 'gas' | 'agua' | 'nada'; produto: string; equacao: string }
const PARES: Par[] = [
  { a: 'Nitrato de prata (AgNO₃)', b: 'Cloreto de sódio (NaCl)', resultado: 'precipitado', produto: 'cloreto de prata (AgCl), um sólido branco', equacao: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃' },
  { a: 'Iodeto de potássio (KI)', b: 'Nitrato de chumbo (Pb(NO₃)₂)', resultado: 'precipitado', produto: 'iodeto de chumbo (PbI₂), um sólido amarelo vivo', equacao: '2 KI + Pb(NO₃)₂ → PbI₂↓ + 2 KNO₃' },
  { a: 'Bicarbonato de sódio (NaHCO₃)', b: 'Vinagre (ácido acético)', resultado: 'gas', produto: 'gás carbônico (CO₂), em bolhas', equacao: 'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑' },
  { a: 'Ácido clorídrico (HCl)', b: 'Hidróxido de sódio (NaOH)', resultado: 'agua', produto: 'água, e o líquido esquenta um pouco', equacao: 'HCl + NaOH → NaCl + H₂O' },
  { a: 'Cloreto de sódio (NaCl)', b: 'Nitrato de potássio (KNO₃)', resultado: 'nada', produto: 'nada novo: os quatro íons continuam soltos na água', equacao: 'Na⁺ + Cl⁻ + K⁺ + NO₃⁻ (continuam separados)' },
]

export default function MisturarSolucoes() {
  const [i, setI] = useState(0)
  const [misturou, setMisturou] = useState(false)
  const p = PARES[i]
  const cor = p.resultado === 'precipitado' ? (i === 1 ? 'var(--color-amarelo)' : 'var(--color-superficie)') : 'transparent'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Misture duas soluções: houve reação?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Par de soluções">
        {PARES.map((x, k) => (
          <button key={x.a} type="button" aria-pressed={k === i} onClick={() => { setI(k); setMisturou(false) }} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.a.split(' (')[0]} + {x.b.split(' (')[0]}</button>
        ))}
      </div>
      <svg viewBox="0 0 120 90" className="mx-auto mt-3 h-auto w-full max-w-[200px]" role="img" aria-label={misturou ? `Resultado: ${p.produto}` : 'Copo antes da mistura'}>
        <path d="M30 8 L90 8 L84 84 L36 84 Z" fill="var(--color-azul-claro)" stroke="var(--color-borda)" strokeWidth={2} />
        {misturou && p.resultado === 'precipitado' && <path d="M38 70 L82 70 L84 84 L36 84 Z" fill={cor} stroke="var(--color-borda)" />}
        {misturou && p.resultado === 'precipitado' && [0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={42 + k * 7} cy={40 + (k % 3) * 9} r={2} fill={cor} stroke="var(--color-suave)" strokeWidth={0.5} />)}
        {misturou && p.resultado === 'gas' && [0, 1, 2, 3, 4, 5, 6].map((k) => <circle key={k} cx={42 + k * 6} cy={20 + (k % 3) * 18} r={3} fill="none" stroke="var(--color-azul)" />)}
      </svg>
      <button type="button" onClick={() => setMisturou(true)} disabled={misturou} className="mt-2 min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white disabled:opacity-50">Misturar</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {!misturou ? <>Você vai misturar <strong>{p.a}</strong> com <strong>{p.b}</strong>. Vai formar sólido, gás, água ou nada?</> : <>Formou-se {p.produto}. {p.resultado === 'nada' ? 'Sem precipitado, gás ou água, não há reação de dupla troca de verdade.' : 'É uma dupla troca: os íons trocaram de par.'} <span className="font-mono text-sm">{p.equacao}</span></>}
      </p>
    </div>
  )
}
