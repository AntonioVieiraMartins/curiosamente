import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// A reta de 0 a 2 cortada em pedaços de 1/baixo. A bolinha anda "cima" pedaços a partir do zero.
export default function FracaoNaReta() {
  const [baixo, setBaixo] = useState(4)
  const [cima, setCima] = useState(3)
  const x0 = 20
  const x1 = 300
  const px = (v: number) => x0 + ((x1 - x0) * v) / 2
  const c = Math.min(cima, 2 * baixo)
  const valor = c / baixo
  const marcas = Array.from({ length: 2 * baixo + 1 }, (_, k) => k)

  function mudarBaixo(b: number) {
    setBaixo(b)
    setCima((v) => Math.min(v, 2 * b))
  }

  const comparacao = c === baixo ? 'é exatamente 1 inteiro' : c < baixo ? 'é menos que 1 inteiro' : c % baixo === 0 ? `são ${c / baixo} inteiros` : `passa de 1 inteiro: é 1 inteiro e mais ${c - baixo}/${baixo}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Frações na reta numérica</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Cada inteiro cortado em" valor={baixo} min={2} max={10} aoMudar={mudarBaixo} />
        <Deslizante rotulo="Quantos pedaços andar" valor={c} min={0} max={2 * baixo} aoMudar={setCima} />
      </div>
      <svg viewBox="0 0 320 80" className="mt-3 h-auto w-full" role="img" aria-label={`Reta de 0 a 2 com a fração ${c}/${baixo} marcada`}>
        <line x1={x0} y1={40} x2={x1} y2={40} stroke="var(--color-texto)" strokeWidth={2} />
        <line x1={px(0)} y1={40} x2={px(valor)} y2={40} stroke="var(--color-coral)" strokeWidth={6} strokeLinecap="round" />
        {marcas.map((k) => (
          <line key={k} x1={px(k / baixo)} y1={k % baixo === 0 ? 28 : 33} x2={px(k / baixo)} y2={k % baixo === 0 ? 52 : 47} stroke="var(--color-texto)" strokeWidth={k % baixo === 0 ? 2 : 1.2} />
        ))}
        {[0, 1, 2].map((v) => (
          <text key={v} x={px(v)} y={70} fontSize={14} textAnchor="middle" fill="var(--color-texto)">{v}</text>
        ))}
        <circle cx={px(valor)} cy={40} r={7} fill="var(--color-coral)" />
        <text x={px(valor)} y={20} fontSize={14} textAnchor="middle" fill="var(--color-coral)">{c}/{baixo}</text>
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Cada inteiro foi cortado em {baixo} pedaços iguais, então cada pedacinho vale 1/{baixo}. Andando {c} pedaços, chegamos a {c}/{baixo}, que {comparacao}.
      </p>
    </div>
  )
}
