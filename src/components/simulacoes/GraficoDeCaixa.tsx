import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { br } from './formatoFisica'

// Box-plot: mínimo, Q1, mediana, Q3 e máximo. Os quartis quase não se mexem quando entra um valor extremo.
const CONJUNTOS = {
  turmaA: { nome: 'Notas da turma A', dados: [3, 4, 5, 5, 6, 6, 7, 7, 8, 9] },
  turmaB: { nome: 'Notas da turma B', dados: [4, 5, 6, 6, 6, 6, 6, 7, 7, 7] },
  tempo: { nome: 'Minutos até a escola', dados: [8, 10, 12, 12, 15, 18, 20, 25, 30, 40] },
} as const
type Id = keyof typeof CONJUNTOS

const mediana = (v: number[]) => {
  const n = v.length
  return n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2
}
// quartis pela "mediana das metades" (sem a mediana, quando n é ímpar), o método usado nos livros do ensino médio
const quartis = (v: number[]) => {
  const n = v.length
  const baixo = v.slice(0, Math.floor(n / 2))
  const alto = v.slice(Math.ceil(n / 2))
  return { q1: mediana(baixo), q2: mediana(v), q3: mediana(alto) }
}

export default function GraficoDeCaixa() {
  const [id, setId] = useState<Id>('turmaA')
  const [extremo, setExtremo] = useState(false)
  const base = [...CONJUNTOS[id].dados]
  const valorExtremo = id === 'tempo' ? 90 : 10
  const dados = (extremo ? [...base, valorExtremo] : base).sort((a, b) => a - b)
  const { q1, q2, q3 } = quartis(dados)
  const min = dados[0]
  const max = dados[dados.length - 1]
  const media = dados.reduce((a, b) => a + b, 0) / dados.length
  const topo = id === 'tempo' ? 100 : 10
  const x = (v: number) => 20 + (v / topo) * 280
  const y0 = 50

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O gráfico de caixa (box-plot)</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Conjunto de dados">
        {(Object.keys(CONJUNTOS) as Id[]).map((k) => (
          <button key={k} type="button" aria-pressed={k === id} onClick={() => setId(k)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${k === id ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{CONJUNTOS[k].nome}</button>
        ))}
      </div>
      <label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={extremo} onChange={(e) => setExtremo(e.target.checked)} className="h-5 w-5 accent-[var(--color-azul)]" />
        Incluir um valor extremo ({valorExtremo})
      </label>
      <svg viewBox="0 0 320 110" className="mt-2 w-full rounded-2xl bg-fundo" role="img" aria-label={`Box-plot: mínimo ${min}, Q1 ${q1}, mediana ${q2}, Q3 ${q3}, máximo ${max}`}>
        <line x1={x(min)} y1={y0} x2={x(q1)} y2={y0} stroke="var(--color-texto)" />
        <line x1={x(q3)} y1={y0} x2={x(max)} y2={y0} stroke="var(--color-texto)" />
        <line x1={x(min)} y1={y0 - 8} x2={x(min)} y2={y0 + 8} stroke="var(--color-texto)" />
        <line x1={x(max)} y1={y0 - 8} x2={x(max)} y2={y0 + 8} stroke="var(--color-texto)" />
        <rect x={x(q1)} y={y0 - 16} width={Math.max(1, x(q3) - x(q1))} height={32} fill="var(--color-azul-claro)" stroke="var(--color-azul)" strokeWidth={1.5} />
        <line x1={x(q2)} y1={y0 - 16} x2={x(q2)} y2={y0 + 16} stroke="var(--color-coral)" strokeWidth={3} />
        <polygon points={`${x(media)},${y0 + 22} ${x(media) - 4},${y0 + 29} ${x(media) + 4},${y0 + 29}`} fill="var(--color-amarelo-escuro)" />
        {dados.map((v, i) => <circle key={i} cx={x(v)} cy={y0 - 30 - (dados.slice(0, i).filter((w) => w === v).length * 6)} r={2.5} fill="var(--color-suave)" />)}
        {[0, topo / 2, topo].map((t) => <text key={t} x={x(t)} y={104} fontSize={8} textAnchor="middle" fill="var(--color-suave)">{t}</text>)}
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {dados.length} valores. Mínimo <strong>{br(min, 1)}</strong>, Q1 <strong>{br(q1, 1)}</strong>, mediana (vermelho) <strong>{br(q2, 1)}</strong>, Q3 <strong>{br(q3, 1)}</strong>, máximo <strong>{br(max, 1)}</strong>. A caixa vai de Q1 a Q3 e guarda a metade do meio dos dados; amplitude interquartil Q3 − Q1 = <strong>{br(q3 - q1, 1)}</strong>. Média (triângulo amarelo) = {br(media, 2)}. {extremo ? 'O valor extremo esticou a "haste" e puxou a média, mas a caixa quase não se mexeu.' : 'Marque o valor extremo e veja o que muda.'}
      </p>
    </div>
  )
}
