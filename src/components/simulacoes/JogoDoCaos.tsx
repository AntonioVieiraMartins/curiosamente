import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Jogo do caos: ande sempre até o meio do caminho de um vértice sorteado. Surge o triângulo de Sierpinski.
const V: [number, number][] = [[150, 12], [20, 232], [280, 232]]

export default function JogoDoCaos() {
  const [pts, setPts] = useState<[number, number][]>([[140, 140]])

  const jogar = (quantos: number) => {
    const novos = pts.slice()
    let [x, y] = novos[novos.length - 1]
    for (let i = 0; i < quantos && novos.length < 8000; i++) {
      const v = V[Math.floor(Math.random() * 3)]
      x = (x + v[0]) / 2
      y = (y + v[1]) / 2
      novos.push([x, y])
    }
    setPts(novos)
  }
  const d = pts.map(([x, y]) => `M${x.toFixed(1)},${y.toFixed(1)}h1.2v1.2h-1.2z`).join('')
  const botao = 'min-h-11 rounded-full border border-borda bg-superficie px-4 text-sm font-semibold'

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Jogo do caos</p>
      <svg viewBox="0 0 300 245" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Jogo do caos com ${pts.length} pontos`}>
        {V.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4} fill="var(--color-coral)" />
        ))}
        <path d={d} fill="var(--color-azul)" />
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={botao} onClick={() => jogar(1)}>+1 ponto</button>
        <button type="button" className={botao} onClick={() => jogar(100)}>+100</button>
        <button type="button" className={botao} onClick={() => jogar(1000)}>+1.000</button>
        <button type="button" className={botao} onClick={() => setPts([[140, 140]])}>Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Pontos: <strong>{pts.length.toLocaleString('pt-BR')}</strong>. Cada ponto novo é o meio do caminho entre o anterior e um dos três cantos, sorteado ao acaso. {pts.length < 300 ? 'No começo parece bagunça. Continue.' : 'A bagunça virou ordem: o triângulo de Sierpinski aparece sozinho.'}
      </p>
    </div>
  )
}
