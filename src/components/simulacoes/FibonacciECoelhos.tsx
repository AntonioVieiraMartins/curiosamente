import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Fibonacci: cada termo é a soma dos dois anteriores; a razão entre vizinhos se aproxima de 1,618...
export default function FibonacciECoelhos() {
  const [n, setN] = useState(10)
  const f: number[] = [1, 1]
  for (let i = 2; i < n; i++) f.push(f[i - 1] + f[i - 2])
  const ultimo = f[n - 1]
  const razao = n >= 2 ? f[n - 1] / f[n - 2] : 1
  const maior = Math.max(...f)
  const largura = 300 / n
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Os coelhos de Fibonacci</p>
      <svg viewBox="0 0 320 110" className="mt-3 w-full" role="img" aria-label={`Barras dos ${n} primeiros termos de Fibonacci`}>
        {f.map((v, i) => (
          <rect key={i} x={10 + i * largura} y={100 - (v / maior) * 90} width={Math.max(2, largura - 3)} height={(v / maior) * 90} rx={2} fill="var(--color-verde)" opacity="0.7" />
        ))}
      </svg>
      <Deslizante rotulo="Meses" valor={n} min={3} max={20} passo={1} aoMudar={setN} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Pares de coelhos mês a mês: {f.join(', ')}.<br />
        No mês {n} há <strong>{ultimo.toLocaleString('pt-BR')}</strong> pares ({f[n - 2]} + {f[n - 3]} = {ultimo}). A razão {ultimo} ÷ {f[n - 2]} ≈ <strong>{razao.toFixed(4).replace('.', ',')}</strong>, perto de 1,618…
      </p>
    </div>
  )
}
