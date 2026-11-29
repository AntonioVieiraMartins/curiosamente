import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Equilíbrio de Hardy-Weinberg: com p e q = 1 − p, os genótipos ficam p², 2pq e q².
// Mostra uma "população de 100" em bolinhas para a pessoa ver as proporções.
const fmt = (x: number) => x.toLocaleString('pt-BR', { maximumFractionDigits: 2 })

export default function HardyWeinbergAoVivo() {
  const [p100, setP100] = useState(70)
  const p = p100 / 100
  const q = 1 - p
  const AA = p * p
  const Aa = 2 * p * q
  const aa = q * q
  // arredonda para 100 bolinhas mantendo o total
  const nAA = Math.round(AA * 100)
  const naa = Math.round(aa * 100)
  const nAa = 100 - nAA - naa
  const bolinhas = [...Array(nAA).fill('AA'), ...Array(nAa).fill('Aa'), ...Array(naa).fill('aa')]
  const corDe = { AA: 'var(--color-azul)', Aa: 'var(--color-verde)', aa: 'var(--color-coral)' } as Record<string, string>

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Equilíbrio de Hardy-Weinberg</p>
      <div className="mt-3"><Deslizante rotulo="Frequência do alelo A (p), em %" valor={p100} min={0} max={100} aoMudar={setP100} /></div>
      <p className="mt-1 text-sm text-suave">q (alelo a) = 1 − p = {fmt(q)}</p>
      <svg viewBox="0 0 200 104" className="mx-auto mt-3 h-auto w-full max-w-xs" role="img" aria-label={`População de 100: ${nAA} AA, ${nAa} Aa e ${naa} aa`}>
        {bolinhas.map((g, k) => (
          <circle key={k} cx={10 + (k % 10) * 20} cy={8 + Math.floor(k / 10) * 10} r={4} fill={corDe[g]} />
        ))}
      </svg>
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        <li className="flex items-center gap-2"><span className="inline-block h-4 w-4 rounded-full bg-azul" /> AA = p² = <strong>{fmt(AA * 100)}%</strong></li>
        <li className="flex items-center gap-2"><span className="inline-block h-4 w-4 rounded-full bg-verde" /> Aa = 2pq = <strong>{fmt(Aa * 100)}%</strong></li>
        <li className="flex items-center gap-2"><span className="inline-block h-4 w-4 rounded-full bg-coral" /> aa = q² = <strong>{fmt(aa * 100)}%</strong></li>
        <li className="pt-1 text-sm text-suave">
          {q > 0 && q < 0.2
            ? `Repare: o alelo a está em ${fmt(q * 100)}% dos cromossomos, mas só ${fmt(aa * 100)}% das pessoas são aa. Quase todo alelo a fica escondido nos Aa.`
            : p100 === 50
              ? 'Com p = q = 0,5, metade da população é heterozigota: é o máximo possível.'
              : 'Mova o controle. Deixe o alelo a raro (p acima de 80%) e compare aa com Aa.'}
        </li>
      </ul>
    </div>
  )
}
