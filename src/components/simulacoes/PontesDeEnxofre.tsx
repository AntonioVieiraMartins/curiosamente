import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Vulcanização: pontes de enxofre ligam as cadeias da borracha. Poucas pontes: elástica. Muitas: dura (como a ebonite).
const NIVEIS = [
  { nome: 'Sem enxofre', pontes: 0, texto: 'Borracha natural crua: grudenta no calor, quebradiça no frio. As cadeias escorregam e não voltam ao lugar.' },
  { nome: 'Pouco enxofre', pontes: 3, texto: 'Poucas pontes: a borracha estica e volta. É a de pneus, elásticos e solas.' },
  { nome: 'Muito enxofre', pontes: 9, texto: 'Pontes demais: a borracha vira um material duro e rígido, a ebonite, usada em pentes e peças antigas.' },
]

export default function PontesDeEnxofre() {
  const [i, setI] = useState(1)
  const [esticado, setEsticado] = useState(false)
  const n = NIVEIS[i]
  const estica = i === 2 ? 1.05 : esticado ? 1.6 : 1
  const meia = 85 * estica // metade do comprimento da cadeia
  const seg = (2 * meia) / 4
  const linha = (y: number) => `M${150 - meia} ${y} q ${seg / 2} -8 ${seg} 0 t ${seg} 0 t ${seg} 0 t ${seg} 0`
  const xs = Array.from({ length: n.pontes }, (_, k) => (n.pontes > 1 ? 150 - meia + 10 + (k * (2 * meia - 20)) / (n.pontes - 1) : 150))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Vulcanização: pontes de enxofre na borracha</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Quantidade de enxofre">
        {NIVEIS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === i} onClick={() => { setI(k); setEsticado(false) }} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <svg viewBox="0 0 300 80" className="mt-3 h-auto w-full" role="img" aria-label={`Duas cadeias com ${n.pontes} pontes de enxofre`}>
        <path d={linha(25)} fill="none" stroke="var(--color-texto)" strokeWidth={2.5} />
        <path d={linha(55)} fill="none" stroke="var(--color-texto)" strokeWidth={2.5} />
        {xs.map((x, k) => <line key={k} x1={x} y1={27} x2={x} y2={53} stroke="var(--color-amarelo-escuro)" strokeWidth={3} />)}
      </svg>
      <button type="button" onClick={() => setEsticado((e) => !e)} className="mt-2 min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">{esticado ? 'Soltar' : 'Esticar'}</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {n.texto} {esticado && i === 0 ? 'Repare: esticada, ela não tem o que a puxe de volta.' : esticado && i === 1 ? 'Esticada, as pontes puxam as cadeias de volta quando você solta.' : ''}
      </p>
    </div>
  )
}
