import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Herança quantitativa: cada alelo "aditivo" soma o mesmo tanto ao fenótipo.
// No cruzamento de dois heterozigotos para n pares, o número de alelos aditivos (0 a 2n)
// segue a linha 2n do triângulo de Pascal, dividida por 4^n.
const BASE = 40
const SOMA = 5

function pascal(m: number) {
  const linha = [1]
  for (let k = 1; k <= m; k++) linha.push((linha[k - 1] * (m - k + 1)) / k)
  return linha
}

export default function GenesAditivos() {
  const [n, setN] = useState(2)
  const linha = pascal(2 * n)
  const total = 4 ** n
  const maior = Math.max(...linha)
  const largura = 300 / linha.length

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantos genes somam?</p>
      <p className="mt-2 text-sm text-suave">Altura de uma planta: base de {BASE} cm, e cada alelo aditivo (letra maiúscula) soma {SOMA} cm. Cruzamento de dois heterozigotos.</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Número de pares de genes">
        {[1, 2, 3, 4].map((k) => (
          <button key={k} type="button" onClick={() => setN(k)} aria-pressed={n === k} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${n === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{k} {k === 1 ? 'par' : 'pares'}</button>
        ))}
      </div>
      <svg viewBox="0 0 320 170" className="mt-3 h-auto w-full rounded-2xl bg-fundo" role="img" aria-label={`Com ${n} pares há ${2 * n + 1} classes de altura, de ${BASE} a ${BASE + SOMA * 2 * n} centímetros. Quantidades em ${total}: ${linha.join(', ')}`}>
        {linha.map((c, k) => {
          const h = (c / maior) * 110
          const x = 10 + k * largura
          return (
            <g key={k}>
              <rect x={x + 2} y={135 - h} width={largura - 4} height={h} rx={3} fill="var(--color-verde)" />
              <text x={x + largura / 2} y={130 - h} fontSize={12} textAnchor="middle" fill="var(--color-texto)">{c}</text>
              {(linha.length <= 5 || k % 2 === 0) && <text x={x + largura / 2} y={152} fontSize={12} textAnchor="middle" fill="var(--color-suave)">{BASE + SOMA * k}</text>}
            </g>
          )
        })}
        <text x={160} y={166} fontSize={12} textAnchor="middle" fill="var(--color-suave)">altura (cm)</text>
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com <strong>{n} {n === 1 ? 'par' : 'pares'}</strong> há <strong>{2 * n + 1} classes</strong> de altura (2n + 1). Cada extremo, de {BASE} cm ou de {BASE + SOMA * 2 * n} cm, sai só <strong>1 vez em {total}</strong>. {n >= 3 ? 'Repare que o gráfico já parece um sino: a maioria fica no meio.' : 'Aumente o número de pares e veja o desenho virar um sino.'}
      </p>
    </div>
  )
}
