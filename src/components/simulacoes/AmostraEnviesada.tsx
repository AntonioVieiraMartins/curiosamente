import { useMemo, useState } from 'react'
import { cartao } from '../ui/estilos'

// População de 100 pessoas: quem fica perto da porta (colunas à esquerda) prefere mais a opção A
function populacao() {
  let s = 7
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  return Array.from({ length: 100 }, (_, i) => {
    const col = i % 10
    return rnd() < 0.9 - 0.07 * col // true = prefere A
  })
}

export default function AmostraEnviesada() {
  const pop = useMemo(() => populacao(), [])
  const [amostra, setAmostra] = useState<number[]>([])
  const [modo, setModo] = useState('')
  const verdade = pop.filter(Boolean).length
  const sorteia = () => {
    const todos = Array.from({ length: 100 }, (_, i) => i)
    for (let i = todos.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[todos[i], todos[j]] = [todos[j], todos[i]]
    }
    setAmostra(todos.slice(0, 20))
    setModo('Sorteio: 20 pessoas escolhidas ao acaso')
  }
  const porta = () => {
    setAmostra(Array.from({ length: 100 }, (_, i) => i).filter((i) => i % 10 < 2))
    setModo('Conveniência: só as 20 pessoas perto da porta')
  }
  const prop = amostra.length ? Math.round((amostra.filter((i) => pop[i]).length / amostra.length) * 100) : 0
  const botao = 'min-h-[44px] rounded-full border border-borda px-4 text-[15px] font-semibold text-suave'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem entra na amostra?</p>
      <svg viewBox="0 0 300 130" className="mt-3 w-full" role="img" aria-label="Cem pessoas em dez colunas; azuis preferem A e laranjas preferem B">
        <text x={4} y={12} fontSize="10" fill="var(--color-suave)">porta</text>
        {pop.map((a, i) => (
          <circle key={i} cx={20 + (i % 10) * 28} cy={26 + Math.floor(i / 10) * 10} r={4.2} fill={a ? 'var(--color-azul)' : 'var(--color-coral)'} opacity={amostra.length === 0 || amostra.includes(i) ? 1 : 0.2} stroke={amostra.includes(i) ? 'var(--color-texto)' : 'none'} />
        ))}
      </svg>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={botao} onClick={sorteia}>Sortear 20 ao acaso</button>
        <button type="button" className={botao} onClick={porta}>Perguntar só perto da porta</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Verdade na população: <strong>{verdade}%</strong> preferem A (azul).{' '}
        {amostra.length > 0 && <>{modo}: <strong>{prop}%</strong> preferem A. {Math.abs(prop - verdade) > 15 ? 'Longe da verdade: amostra enviesada!' : 'Perto da verdade.'}</>}
      </p>
    </div>
  )
}
