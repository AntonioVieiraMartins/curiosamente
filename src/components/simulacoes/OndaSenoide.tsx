import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { br } from './formatoFisica'

// y = D + A·sen(B·(x − C)): cada número muda um jeito da onda (altura, aperto, deslocamento, nível)
export default function OndaSenoide() {
  const [A, setA] = useState(2)
  const [B, setB] = useState(1)
  const [C, setC] = useState(0)
  const [D, setD] = useState(0)
  const periodo = (2 * Math.PI) / B

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Monte a sua onda: y = D + A·sen(B·(x − C))</p>
      <Grafico
        aria="Gráfico da função seno com os parâmetros escolhidos, comparada com y igual a seno de x"
        xmin={0}
        xmax={12}
        ymin={-6}
        ymax={6}
        passoX={2}
        passoY={2}
        curvas={[
          { f: (x) => Math.sin(x), cor: 'var(--color-suave)', tracejado: true, largura: 1.5 },
          { f: (x) => D + A * Math.sin(B * (x - C)), cor: 'var(--color-coral)' },
        ]}
      />
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Amplitude (A)" valor={A} min={0.5} max={4} passo={0.5} aoMudar={setA} />
        <Deslizante rotulo="Aperto (B)" valor={B} min={0.5} max={3} passo={0.5} aoMudar={setB} />
        <Deslizante rotulo="Deslocamento (C)" valor={C} min={0} max={3} passo={0.5} aoMudar={setC} />
        <Deslizante rotulo="Nível (D)" valor={D} min={-2} max={2} aoMudar={setD} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A onda vermelha vai de <strong>{br(D - A, 1)}</strong> a <strong>{br(D + A, 1)}</strong> (amplitude {br(A, 1)} em torno do nível {br(D, 0)}). Período: 2π ÷ {br(B, 1)} ≈ <strong>{br(periodo, 2)}</strong>. A tracejada é y = sen x, para comparar.
      </p>
    </div>
  )
}
