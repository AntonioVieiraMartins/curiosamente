import { useState } from 'react'
import { cartao, botaoPrimario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Uma população de 400 pessoas; quem torce pelo time azul está mais concentrado à direita (por isso uma amostra só da esquerda engana)
type Pessoa = { x: number; y: number; azul: boolean }

function gerar(): Pessoa[] {
  const lista: Pessoa[] = []
  for (let i = 0; i < 400; i++) {
    const x = Math.random()
    const y = Math.random()
    lista.push({ x, y, azul: Math.random() < 0.15 + 0.5 * x })
  }
  return lista
}

export default function AmostraDaPopulacao() {
  const [pop] = useState(gerar)
  const [n, setN] = useState(40)
  const [enviesada, setEnviesada] = useState(false)
  const [sel, setSel] = useState<number[]>([])
  const real = pop.filter((p) => p.azul).length / pop.length
  const candidatos = pop.map((_, i) => i).filter((i) => !enviesada || pop[i].x < 0.5)

  const sortear = () => {
    const c = [...candidatos]
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[c[i], c[j]] = [c[j], c[i]]
    }
    setSel(c.slice(0, n))
  }
  const est = sel.length ? sel.filter((i) => pop[i].azul).length / sel.length : null

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Da amostra à população</p>
      <svg viewBox="0 0 300 150" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="População de 400 pessoas, com a amostra destacada">
        {pop.map((p, i) => (
          <circle key={i} cx={10 + p.x * 280} cy={10 + p.y * 130} r={sel.includes(i) ? 4.2 : 2.4} fill={p.azul ? 'var(--color-azul)' : 'var(--color-coral)'} opacity={sel.length === 0 || sel.includes(i) ? 1 : 0.3} stroke={sel.includes(i) ? 'var(--color-texto)' : 'none'} />
        ))}
        <line x1={150} y1={4} x2={150} y2={146} stroke="var(--color-suave)" strokeDasharray="3 3" opacity={enviesada ? 1 : 0} />
      </svg>
      <div className="mt-3"><Deslizante rotulo="Tamanho da amostra" valor={n} min={5} max={200} passo={5} aoMudar={(v) => { setN(v); setSel([]) }} /></div>
      <label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={enviesada} onChange={(e) => { setEnviesada(e.target.checked); setSel([]) }} className="h-5 w-5 accent-[var(--color-azul)]" /> Pesquisar só na metade esquerda (amostra enviesada)
      </label>
      <button type="button" onClick={sortear} className={`${botaoPrimario} mt-3`}>Sortear amostra</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Na população inteira, <strong>{(real * 100).toFixed(1).replace('.', ',')}%</strong> torcem pelo azul.
        {est === null ? ' Sorteie uma amostra para estimar.' : <> Na amostra de {sel.length}: <strong>{(est * 100).toFixed(1).replace('.', ',')}%</strong>. {enviesada ? 'Amostra enviesada: erra de um lado, não importa o tamanho.' : 'Amostra aleatória: erra pouco e, ao repetir, fica em torno do valor real.'}</>}
      </p>
    </div>
  )
}
