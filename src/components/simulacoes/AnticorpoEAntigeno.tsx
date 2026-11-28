import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Cada antígeno tem um "formato" na superfície; só o anticorpo de ponta complementar se encaixa (especificidade)
const FORMAS = ['triângulo', 'quadrado', 'círculo'] as const
type Forma = (typeof FORMAS)[number]
const MICROBIOS: { nome: string; forma: Forma }[] = [
  { nome: 'Vírus do sarampo', forma: 'triângulo' },
  { nome: 'Bactéria do tétano', forma: 'quadrado' },
  { nome: 'Vírus da gripe', forma: 'círculo' },
]

function Ponta({ forma, x, y, cor }: { forma: Forma; x: number; y: number; cor: string }) {
  if (forma === 'triângulo') return <polygon points={`${x - 10},${y + 8} ${x + 10},${y + 8} ${x},${y - 10}`} fill={cor} />
  if (forma === 'quadrado') return <rect x={x - 9} y={y - 9} width={18} height={18} fill={cor} />
  return <circle cx={x} cy={y} r={10} fill={cor} />
}

export default function AnticorpoEAntigeno() {
  const [m, setM] = useState(0)
  const [a, setA] = useState<Forma>('quadrado')
  const alvo = MICROBIOS[m]
  const encaixa = alvo.forma === a
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Chave e fechadura: qual anticorpo se encaixa?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Micróbio">
        {MICROBIOS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === m} onClick={() => setM(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === m ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <svg viewBox="0 0 300 120" className="mt-3 h-auto w-full" role="img" aria-label={`Antígeno em forma de ${alvo.forma} e anticorpo com ponta de ${a}`}>
        <circle cx={70} cy={60} r={36} fill="var(--color-fundo)" stroke="var(--color-coral)" strokeWidth={2} />
        <Ponta forma={alvo.forma} x={116} y={60} cor="var(--color-coral)" />
        <text x={70} y={64} fontSize={11} textAnchor="middle" fill="var(--color-texto)">antígeno</text>
        <g transform={encaixa ? 'translate(-24 0)' : ''}>
          <line x1={230} y1={60} x2={270} y2={60} stroke="var(--color-azul)" strokeWidth={6} />
          <line x1={230} y1={60} x2={200} y2={35} stroke="var(--color-azul)" strokeWidth={6} />
          <line x1={230} y1={60} x2={200} y2={85} stroke="var(--color-azul)" strokeWidth={6} />
          <Ponta forma={a} x={162} y={60} cor="var(--color-azul)" />
          <line x1={172} y1={60} x2={230} y2={60} stroke="var(--color-azul)" strokeWidth={6} />
        </g>
      </svg>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Ponta do anticorpo">
        {FORMAS.map((f) => (
          <button key={f} type="button" aria-pressed={f === a} onClick={() => setA(f)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${f === a ? 'border-verde bg-verde text-white' : 'border-borda bg-superficie'}`}>Anticorpo {f}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {encaixa
          ? <><strong>Encaixou!</strong> O anticorpo gruda no antígeno do {alvo.nome.toLowerCase()}, marca o micróbio para os fagócitos e impede que ele entre nas células.</>
          : <><strong>Não encaixa.</strong> Esse anticorpo foi feito para outro antígeno. Cada anticorpo reconhece um formato só: é por isso que a vacina do sarampo não protege contra a gripe.</>}
      </p>
    </div>
  )
}
