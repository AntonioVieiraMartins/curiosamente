import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Inteira R$ 20 e meia R$ 10: x + y = N e 20x + 10y = T
export default function IngressosDoCinema() {
  const [n, setN] = useState(50)
  const [t, setT] = useState(800)
  const x = t / 10 - n // inteiras (de 20x + 10(n − x) = t)
  const y = n - x
  const valido = x >= 0 && y >= 0
  const k = 280 / Math.max(n, 1)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ingressos do cinema</p>
      <svg viewBox="0 0 320 50" className="mt-3 w-full" role="img" aria-label="Barra com a parte de ingressos inteiros e a de meia-entrada">
        {valido && (
          <>
            <rect x={20} y={8} width={x * k} height={26} rx={4} fill="var(--color-azul)" opacity="0.7" />
            <rect x={20 + x * k} y={8} width={y * k} height={26} rx={4} fill="var(--color-coral)" opacity="0.7" />
          </>
        )}
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Pessoas no cinema" valor={n} min={10} max={100} passo={5} aoMudar={setN} />
        <Deslizante rotulo="Arrecadado (R$)" valor={t} min={100} max={2000} passo={50} aoMudar={setT} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Inteira R$ 20 e meia R$ 10. Sistema: x + y = {n} e 20x + 10y = {t}. Substituindo y = {n} − x: 10x + {10 * n} = {t}, então <strong>x = {x}</strong>.{' '}
        {valido
          ? <>Foram <strong>{x} inteiras</strong> e <strong>{y} meias</strong>.</>
          : <>Mas isso daria um número negativo de ingressos: <strong>esses dados não combinam</strong>. O total precisa ficar entre R$ {10 * n} (só meias) e R$ {20 * n} (só inteiras).</>}
      </p>
    </div>
  )
}
