import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Gargalo de garrafa e efeito fundador: uma amostra pequena, sorteada ao acaso, refaz a população inteira.
// 60 alelos de 4 cores. Sobram (ou partem) poucos, e a população volta a 60 só com as cores que sobraram.
const CORES = ['var(--color-azul)', 'var(--color-coral)', 'var(--color-verde)', 'var(--color-amarelo)']
const NOMES = ['azul', 'coral', 'verde', 'amarelo']
const INICIAL = [24, 18, 12, 6]
const TOTAL = 60

const montar = (cont: number[]) => cont.flatMap((c, k) => Array(c).fill(k) as number[])

export default function GargaloDeGarrafa() {
  const [pop, setPop] = useState<number[]>(montar(INICIAL))
  const [sobra, setSobra] = useState(6)
  const [passou, setPassou] = useState(false)

  // O sorteio fica no clique: escolhe "sobra" alelos ao acaso e depois a população cresce mantendo as proporções
  function catastrofe() {
    const embaralhado = [...pop].sort(() => Math.random() - 0.5)
    const sobreviventes = embaralhado.slice(0, sobra)
    const cont = CORES.map((_, k) => sobreviventes.filter((x) => x === k).length)
    const nova = cont.map((c) => Math.round((c / sobra) * TOTAL))
    // ajusta o arredondamento para fechar 60
    const dif = TOTAL - nova.reduce((a, b) => a + b, 0)
    const maior = nova.indexOf(Math.max(...nova))
    nova[maior] += dif
    setPop(montar(nova))
    setPassou(true)
  }
  function recomecar() {
    setPop(montar(INICIAL))
    setPassou(false)
  }

  const cont = CORES.map((_, k) => pop.filter((x) => x === k).length)
  const perdidas = cont.filter((c) => c === 0).length

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Gargalo de garrafa</p>
      <svg viewBox="0 0 240 70" className="mx-auto mt-3 h-auto w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`População com ${cont.map((c, k) => `${c} ${NOMES[k]}`).join(', ')}`}>
        {pop.map((k, j) => <circle key={j} cx={12 + (j % 15) * 15.5} cy={12 + Math.floor(j / 15) * 15} r={5.5} fill={CORES[k]} />)}
      </svg>
      <ul className="mt-3 grid grid-cols-2 gap-1 text-sm sm:grid-cols-4">
        {cont.map((c, k) => (
          <li key={k} className="flex items-center gap-2"><span className="inline-block h-4 w-4 rounded-full" style={{ background: CORES[k] }} /> {NOMES[k]}: <strong>{Math.round((c / TOTAL) * 100)}%</strong></li>
        ))}
      </ul>
      <p className="mt-3 text-sm font-semibold">Quantos alelos sobram (ou fundam a ilha)?</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Sobreviventes">
        {[4, 6, 10, 30].map((s) => (
          <button key={s} type="button" onClick={() => setSobra(s)} aria-pressed={sobra === s} className={`min-h-11 min-w-12 rounded-full border px-3 text-sm font-semibold ${sobra === s ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{s}</button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={catastrofe} className="min-h-11 rounded-full bg-coral px-4 text-sm font-semibold text-white">Passar pelo gargalo</button>
        <button type="button" onClick={recomecar} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {!passou
          ? 'No começo: 40% azul, 30% coral, 20% verde e 10% amarelo. Escolha quantos sobrevivem e passe pelo gargalo.'
          : perdidas > 0
            ? `A população voltou a crescer, mas ${perdidas === 1 ? 'uma cor sumiu' : `${perdidas} cores sumiram`} para sempre. As frequências mudaram por puro acaso, sem nenhuma vantagem.`
            : 'Todas as cores sobreviveram desta vez, mas as frequências mudaram. Tente de novo com poucos sobreviventes, e depois com 30.'}
      </p>
    </div>
  )
}
