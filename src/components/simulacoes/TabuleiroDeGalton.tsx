import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Tabuleiro de Galton: cada bolinha vai à esquerda ou à direita em cada pino; o total forma o "sino"
export default function TabuleiroDeGalton() {
  const [niveis, setNiveis] = useState(8)
  const [cont, setCont] = useState<number[]>(Array(13).fill(0))
  const total = cont.reduce((a, b) => a + b, 0)

  const soltar = (m: number) => {
    setCont((c) => {
      const novo = [...c]
      for (let i = 0; i < m; i++) {
        let pos = 0
        for (let j = 0; j < niveis; j++) pos += Math.random() < 0.5 ? 1 : 0
        novo[pos]++
      }
      return novo
    })
  }
  const max = Math.max(...cont, 1)
  const larg = 260 / (niveis + 1)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Tabuleiro de Galton</p>
      <div className="mt-3"><Deslizante rotulo="Fileiras de pinos" valor={niveis} min={2} max={12} aoMudar={(v) => { setNiveis(v); setCont(Array(13).fill(0)) }} /></div>
      <svg viewBox="0 0 300 130" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Histograma das posições finais das bolinhas">
        {Array.from({ length: niveis + 1 }, (_, i) => (
          <g key={i}>
            <rect x={20 + i * larg + 1} y={115 - (cont[i] / max) * 100} width={larg - 2} height={(cont[i] / max) * 100} fill="var(--color-azul)" />
            {larg > 18 && <text x={20 + i * larg + larg / 2} y={112 - (cont[i] / max) * 100} textAnchor="middle" fontSize={8}>{cont[i] || ''}</text>}
          </g>
        ))}
        <line x1={20} y1={115} x2={280} y2={115} stroke="var(--color-suave)" />
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => soltar(1)} className={botaoPrimario}>+1</button>
        <button type="button" onClick={() => soltar(100)} className={botaoPrimario}>+100</button>
        <button type="button" onClick={() => soltar(1000)} className={botaoPrimario}>+1000</button>
        <button type="button" onClick={() => setCont(Array(13).fill(0))} className={botaoSecundario}>Zerar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {total === 0 ? 'Solte bolinhas e veja a forma de sino aparecer.' : <>Bolinhas: <strong>{total.toLocaleString('pt-BR')}</strong>. O meio recebe mais porque há mais <em>caminhos</em> até ele (os números do triângulo de Pascal). As pontas exigem sempre ir para o mesmo lado.</>}
      </p>
    </div>
  )
}
