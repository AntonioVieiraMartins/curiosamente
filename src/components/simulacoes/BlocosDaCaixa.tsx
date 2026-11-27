import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Volume do bloco retangular: cubinhos da base vezes o número de camadas
export default function BlocosDaCaixa() {
  const [c, setC] = useState(4)
  const [l, setL] = useState(3)
  const [a, setA] = useState(2)
  const lado = 18
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Encher a caixa de cubinhos</p>
      <svg viewBox="0 0 330 170" className="mt-3 w-full" role="img" aria-label={`Base com ${c} por ${l} cubinhos`}>
        {Array.from({ length: l }).map((_, j) =>
          Array.from({ length: c }).map((_, i) => (
            <rect key={`${i}-${j}`} x={20 + i * lado} y={15 + j * lado} width={lado - 2} height={lado - 2} rx={2} fill="var(--color-azul)" opacity={0.75} />
          )),
        )}
        {Array.from({ length: a }).map((_, k) => (
          <rect key={k} x={230 + k * 3} y={150 - (k + 1) * 14} width={80} height={12} rx={2} fill="var(--color-coral)" opacity={0.8} />
        ))}
        <text x={20} y={165} fontSize="11" fill="var(--color-suave)">Base: {c} × {l} = {c * l} cubinhos</text>
        <text x={230} y={14} fontSize="11" fill="var(--color-suave)">{a} camada{a > 1 ? 's' : ''}</text>
      </svg>
      <Deslizante rotulo="Comprimento" valor={c} min={1} max={8} passo={1} aoMudar={setC} />
      <Deslizante rotulo="Largura" valor={l} min={1} max={6} passo={1} aoMudar={setL} />
      <Deslizante rotulo="Altura (camadas)" valor={a} min={1} max={6} passo={1} aoMudar={setA} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Volume = {c} × {l} × {a} = <strong>{c * l * a} cubinhos</strong>. É a área da base ({c * l}) vezes a altura ({a}).
      </p>
    </div>
  )
}
