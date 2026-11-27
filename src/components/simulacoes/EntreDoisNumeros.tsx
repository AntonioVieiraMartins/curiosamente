import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Entre dois racionais sempre cabe outro: o meio de um intervalo cada vez menor
export default function EntreDoisNumeros() {
  const [n, setN] = useState(0)
  const largura = 1 / 2 ** n
  const a = 0
  const b = largura
  const meio = (a + b) / 2
  const botao = 'min-h-[44px] rounded-full border border-borda px-4 text-[15px] font-semibold text-suave'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Sempre cabe outro número</p>
      <svg viewBox="0 0 300 90" className="mt-3 w-full" role="img" aria-label="Segmento de reta entre 0 e um número, com o ponto do meio marcado">
        <line x1={20} y1={50} x2={280} y2={50} stroke="var(--color-suave)" strokeWidth={2} />
        <circle cx={20} cy={50} r={5} fill="var(--color-azul)" />
        <circle cx={280} cy={50} r={5} fill="var(--color-azul)" />
        <circle cx={150} cy={50} r={5} fill="var(--color-coral)" />
        <text x={20} y={78} textAnchor="middle" fontSize="11" fill="var(--color-suave)">0</text>
        <text x={280} y={78} textAnchor="middle" fontSize="11" fill="var(--color-suave)">{n === 0 ? '1' : `1/${2 ** n}`}</text>
        <text x={150} y={30} textAnchor="middle" fontSize="11" fill="var(--color-coral)">{n === 0 ? '1/2' : `1/${2 ** (n + 1)}`}</text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={botao} onClick={() => setN(n + 1)} disabled={n >= 40}>Aproximar: olhar a metade esquerda</button>
        <button type="button" className={botao} onClick={() => setN(0)}>Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Entre 0 e {n === 0 ? '1' : `1/${2 ** n}`} há o número {n === 0 ? '1/2' : `1/${2 ** (n + 1)}`} (aprox. {meio.toPrecision(2).replace('.', ',')}). Dá para repetir para sempre: <strong>não existe o "próximo" número</strong> depois do 0. Largura do intervalo: {largura.toPrecision(2).replace('.', ',')}.
      </p>
    </div>
  )
}
