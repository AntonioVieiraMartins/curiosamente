import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Árvore de possibilidades: cada ramo se divide de novo
export default function ArvoreDeEscolhas() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(2)
  const botao = (ativo: boolean) => `min-h-[44px] min-w-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  const w = 300
  const yA = 60
  const yB = 130
  const xs1 = Array.from({ length: a }, (_, k) => ((k + 0.5) / a) * w)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Árvore de possibilidades</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[15px]">
        <span>Pratos:</span>
        {[2, 3, 4].map((n) => <button key={n} type="button" className={botao(n === a)} onClick={() => setA(n)}>{n}</button>)}
        <span className="ml-2">Sobremesas:</span>
        {[2, 3].map((n) => <button key={n} type="button" className={botao(n === b)} onClick={() => setB(n)}>{n}</button>)}
      </div>
      <svg viewBox="0 0 300 160" className="mt-3 w-full" role="img" aria-label={`Árvore com ${a} pratos e ${b} sobremesas para cada prato`}>
        <circle cx={150} cy={14} r={5} fill="var(--color-texto)" />
        {xs1.map((x1, i) => (
          <g key={i}>
            <line x1={150} y1={14} x2={x1} y2={yA} stroke="var(--color-borda)" />
            <circle cx={x1} cy={yA} r={5} fill="var(--color-azul)" />
            {Array.from({ length: b }, (_, j) => {
              const x2 = x1 + (j - (b - 1) / 2) * (w / a / (b + 0.5))
              return (
                <g key={j}>
                  <line x1={x1} y1={yA} x2={x2} y2={yB} stroke="var(--color-borda)" />
                  <circle cx={x2} cy={yB} r={4} fill="var(--color-coral)" />
                </g>
              )
            })}
          </g>
        ))}
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Cada um dos {a} pratos se abre em {b} sobremesas: {a} × {b} = <strong>{a * b} menus diferentes</strong>. Conte as bolinhas laranjas embaixo.
      </p>
    </div>
  )
}
