import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Algumas espécies de hominíneos e o intervalo (em mil anos atrás) em que há fósseis delas.
// Datas aproximadas; novas descobertas mudam os limites. Escala comprimida (raiz quadrada) para caber o recente.
const ESPECIES = [
  { nome: 'Sahelanthropus', de: 7200, ate: 6800 },
  { nome: 'Ardipithecus', de: 4500, ate: 4300 },
  { nome: 'A. afarensis', de: 3900, ate: 2900 },
  { nome: 'Paranthropus', de: 2700, ate: 1000 },
  { nome: 'H. habilis', de: 2400, ate: 1500 },
  { nome: 'H. erectus', de: 1900, ate: 110 },
  { nome: 'H. naledi', de: 335, ate: 236 },
  { nome: 'neandertais', de: 400, ate: 40 },
  { nome: 'denisovanos', de: 200, ate: 50 },
  { nome: 'H. floresiensis', de: 100, ate: 50 },
  { nome: 'H. sapiens', de: 300, ate: 0 },
]
const MOMENTOS = [
  { t: 7000, rotulo: 'há 7 milhões de anos' },
  { t: 4400, rotulo: 'há 4,4 milhões de anos' },
  { t: 3200, rotulo: 'há 3,2 milhões de anos (Lucy)' },
  { t: 2000, rotulo: 'há 2 milhões de anos' },
  { t: 1000, rotulo: 'há 1 milhão de anos' },
  { t: 300, rotulo: 'há 300 mil anos' },
  { t: 100, rotulo: 'há 100 mil anos' },
  { t: 50, rotulo: 'há 50 mil anos' },
  { t: 30, rotulo: 'há 30 mil anos' },
  { t: 0, rotulo: 'hoje' },
]
const X = (t: number) => 118 + 210 * (1 - Math.sqrt(Math.min(t, 7200) / 7200))
const MARCAS = [
  { t: 7000, txt: '7 mi' },
  { t: 2000, txt: '2 mi' },
  { t: 500, txt: '500 mil' },
  { t: 0, txt: 'hoje' },
]

export default function QuemViviaQuando() {
  const [i, setI] = useState(7)
  const { t, rotulo } = MOMENTOS[i]
  const vivas = ESPECIES.filter((e) => e.ate <= t && t <= e.de)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem vivia quando?</p>
      <svg viewBox="0 0 340 214" className="mt-3 h-auto w-full rounded-2xl bg-fundo" role="img" aria-label={`Linha do tempo de ${ESPECIES.length} espécies de hominíneos. ${rotulo}: ${vivas.map((e) => e.nome).join(', ') || 'nenhuma das espécies da lista'}.`}>
        {ESPECIES.map((e, k) => {
          const y = 10 + k * 16
          const viva = vivas.includes(e)
          return (
            <g key={e.nome}>
              <text x={112} y={y + 10} fontSize={12} textAnchor="end" fill={viva ? 'var(--color-texto)' : 'var(--color-suave)'} fontWeight={viva ? 700 : 400}>{e.nome}</text>
              <rect x={X(e.de)} y={y + 1} width={Math.max(4, X(e.ate) - X(e.de))} height={11} rx={5} fill={viva ? 'var(--color-coral)' : 'var(--color-azul)'} fillOpacity={viva ? 1 : 0.45} />
            </g>
          )
        })}
        <line x1={X(t)} y1={6} x2={X(t)} y2={188} stroke="var(--color-texto)" strokeWidth={2} strokeDasharray="4 3" />
        {MARCAS.map((m) => (
          <text key={m.t} x={X(m.t)} y={204} fontSize={12} textAnchor={m.t === 0 ? 'end' : 'middle'} fill="var(--color-suave)">{m.txt}</text>
        ))}
      </svg>
      <label htmlFor="momento-hominineos" className="mt-3 block text-sm font-semibold">Arraste para mudar o momento</label>
      <input id="momento-hominineos" type="range" min={0} max={MOMENTOS.length - 1} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-valuetext={rotulo} className="mt-1 w-full accent-[var(--color-azul)]" />
      <p aria-live="polite" className="mt-2 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{rotulo[0].toUpperCase() + rotulo.slice(1)}:</strong>{' '}
        {vivas.length === 0
          ? 'nenhuma das espécies desta lista tem fósseis nesse momento.'
          : vivas.length === 1
            ? `só ${vivas[0].nome}, pelo que se sabe até agora.`
            : `${vivas.length} espécies ao mesmo tempo: ${vivas.map((e) => e.nome).join(', ')}.`}
        {t <= 100 && t >= 50 ? ' Nossa espécie já dividiu o planeta com outros tipos de humanos.' : ''}
      </p>
      <p className="mt-2 text-xs text-suave">Datas aproximadas. A escala do tempo é comprimida para caber o passado recente.</p>
    </div>
  )
}
