import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Ácido acético (Ka = 1,8 × 10⁻⁵ a 25 °C). Resolve Ka = α²M / (1 − α) sem aproximar:
// α = (−Ka + √(Ka² + 4·Ka·M)) / (2M). [H⁺] = α·M (o H⁺ da água é desprezado nessas concentrações).
const KA = 1.8e-5

export default function GrauDeIonizacao() {
  const [expoente, setExpoente] = useState(-1) // M = 10^expoente
  const m = Math.pow(10, expoente)
  const alfa = (-KA + Math.sqrt(KA * KA + 4 * KA * m)) / (2 * m)
  const h = alfa * m
  const ph = -Math.log10(h)
  const pct = alfa * 100
  const ionizadas = Math.max(1, Math.round(alfa * 40))

  const formatoM = m >= 0.01 ? m.toLocaleString('pt-BR') : `10${['⁻¹', '⁻²', '⁻³', '⁻⁴', '⁻⁵'][-expoente - 1] ?? ''}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Diluir um ácido fraco: o ácido acético</p>
      <div className="mt-3">
        <Deslizante rotulo="Concentração (expoente de 10, em mol/L)" valor={expoente} min={-5} max={0} aoMudar={setExpoente} />
      </div>
      <svg viewBox="0 0 320 70" className="mt-3 h-auto w-full" role="img" aria-label={`De cada 40 moléculas de ácido, cerca de ${ionizadas} estão ionizadas`}>
        {Array.from({ length: 40 }, (_, k) => {
          const x = 12 + (k % 20) * 15
          const y = 18 + Math.floor(k / 20) * 30
          const ion = k < ionizadas
          return <circle key={k} cx={x} cy={y} r={6} fill={ion ? 'var(--color-coral)' : 'var(--color-azul-claro)'} stroke={ion ? 'var(--color-coral)' : 'var(--color-azul)'} strokeWidth={1.2} />
        })}
      </svg>
      <p className="text-center text-sm text-suave">De 40 moléculas: em coral, as ionizadas (H⁺ + CH₃COO⁻); em azul, as inteiras.</p>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Concentração</p><p className="font-serif text-xl">{formatoM} mol/L</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Grau α</p><p className="font-serif text-xl">{pct < 10 ? pct.toFixed(1).replace('.', ',') : Math.round(pct)}%</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">pH</p><p className="font-serif text-xl">{ph.toFixed(1).replace('.', ',')}</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {expoente >= -1
          ? 'Concentrado, o ácido acético quase não se ioniza: é um ácido fraco. Vá diluindo e veja o grau de ionização.'
          : expoente >= -3
            ? 'Diluindo, uma fração maior das moléculas se ioniza (lei de Ostwald). O pH sobe, porque o total de H⁺ por litro ainda cai.'
            : 'Muito diluído, boa parte das moléculas se ioniza. O ácido continua fraco (o Ka não mudou), mas o grau de ionização cresce.'}
      </p>
    </div>
  )
}
