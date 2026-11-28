import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Variação de temperatura aproximada ao dissolver uns 30 g de cada sólido em 100 mL de água a 25 °C (ilustrativo).
const SAIS = [
  { nome: 'Cloreto de cálcio (CaCl₂)', dT: 25, uso: 'bolsas quentes instantâneas' },
  { nome: 'Nitrato de amônio (NH₄NO₃)', dT: -18, uso: 'bolsas frias instantâneas, para pancadas' },
  { nome: 'Cloreto de sódio (NaCl)', dT: -1, uso: 'quase não muda: o sal de cozinha' },
  { nome: 'Hidróxido de sódio (NaOH)', dT: 30, uso: 'esquenta muito: perigoso de manusear' },
]

export default function BolsaQuenteEFria() {
  const [i, setI] = useState<number | null>(null)
  const s = i === null ? null : SAIS[i]
  const t = 25 + (s ? s.dT : 0)
  const altura = ((t - 0) / 60) * 90
  const cor = t > 30 ? 'var(--color-coral)' : t < 20 ? 'var(--color-azul)' : 'var(--color-amarelo-escuro)'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Dissolva e sinta: esquenta ou esfria?</p>
      <div className="mt-3 flex items-center gap-4">
        <svg viewBox="0 0 40 110" className="h-32 w-auto shrink-0" role="img" aria-label={`Termômetro marcando ${t} graus`}>
          <rect x={14} y={6} width={12} height={90} rx={6} fill="var(--color-fundo)" stroke="var(--color-borda)" />
          <rect x={16} y={96 - altura} width={8} height={altura} rx={4} fill={cor} className="transition-all duration-700" />
          <circle cx={20} cy={100} r={9} fill={cor} />
        </svg>
        <p className="font-serif text-3xl">{t} °C</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sólido dissolvido">
        {SAIS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {!s ? 'A água começa a 25 °C. Escolha um sólido para dissolver.' : s.dT > 2 ? <>A água foi para {t} °C: o processo <strong>libera calor</strong> (exotérmico). Uso: {s.uso}.</> : s.dT < -2 ? <>A água caiu para {t} °C: o processo <strong>absorve calor</strong> da água (endotérmico). Uso: {s.uso}.</> : <>Quase nada mudou ({t} °C): {s.uso}.</>} Valores aproximados.
      </p>
    </div>
  )
}
