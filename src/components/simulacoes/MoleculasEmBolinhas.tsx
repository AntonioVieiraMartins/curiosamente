import { useState } from 'react'
import { cartao } from '../ui/estilos'

// H₂ + O₂ → H₂O em bolinhas: mostra por que não se pode mexer no índice, só no coeficiente.
const COR = { H: 'var(--color-azul-claro)', O: 'var(--color-coral)' }

function Molecula({ atomos, x, y }: { atomos: ('H' | 'O')[]; x: number; y: number }) {
  return (
    <g>
      {atomos.map((a, i) => (
        <circle key={i} cx={x + i * 13} cy={y} r={a === 'O' ? 8 : 6} fill={COR[a]} stroke="var(--color-texto)" strokeWidth={0.8} />
      ))}
    </g>
  )
}

export default function MoleculasEmBolinhas() {
  const [h2, setH2] = useState(1)
  const [o2, setO2] = useState(1)
  const [agua, setAgua] = useState(1)
  const hEsq = 2 * h2
  const oEsq = 2 * o2
  const hDir = 2 * agua
  const oDir = agua
  const ok = hEsq === hDir && oEsq === oDir
  const linha = (rot: string, v: number, set: (n: number) => void) => (
    <div className="flex items-center gap-2">
      <span className="w-14 font-serif text-lg">{rot}</span>
      <button type="button" aria-label={`Menos ${rot}`} onClick={() => set(Math.max(1, v - 1))} className="h-11 w-11 rounded-full border border-borda">−</button>
      <span className="w-6 text-center font-semibold">{v}</span>
      <button type="button" aria-label={`Mais ${rot}`} onClick={() => set(Math.min(4, v + 1))} className="h-11 w-11 rounded-full border border-borda">+</button>
    </div>
  )
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Conte as bolinhas: hidrogênio + oxigênio → água</p>
      <svg viewBox="0 0 300 110" className="mt-3 h-auto w-full" role="img" aria-label={`${h2} H₂ mais ${o2} O₂ formando ${agua} H₂O`}>
        {Array.from({ length: h2 }, (_, k) => <Molecula key={`h${k}`} atomos={['H', 'H']} x={20} y={15 + k * 24} />)}
        {Array.from({ length: o2 }, (_, k) => <Molecula key={`o${k}`} atomos={['O', 'O']} x={70} y={15 + k * 24} />)}
        <text x={140} y={58} fontSize={22} textAnchor="middle" fill="var(--color-texto)">→</text>
        {Array.from({ length: agua }, (_, k) => <Molecula key={`a${k}`} atomos={['H', 'O', 'H']} x={190} y={15 + k * 24} />)}
      </svg>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {linha('H₂', h2, setH2)}
        {linha('O₂', o2, setO2)}
        {linha('H₂O', agua, setAgua)}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Antes da seta: {hEsq} H (azul) e {oEsq} O (vermelho). Depois: {hDir} H e {oDir} O.{' '}
        {ok && o2 === 1 ? <strong>Mesmo número de bolinhas dos dois lados: balanceada! 2 H₂ + O₂ → 2 H₂O.</strong> : ok ? 'Balanceada, mas com o dobro de tudo. Os menores números possíveis são 2, 1 e 2.' :'Ainda não bate. Repare que cada água sempre leva 2 H e 1 O: para mudar a contagem, só dá para colocar mais moléculas inteiras.'}
      </p>
    </div>
  )
}
