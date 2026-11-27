import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { num } from './geo/coords'

// |x − a| como função por partes: x − a para a direita, a − x para a esquerda
export default function PartesDoModulo() {
  const [a, setA] = useState(2)
  const [x, setX] = useState(-1)
  const direita = x >= a

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O módulo é duas retas coladas</p>
      <Grafico
        aria={`Gráfico de |x − ${a}| em duas partes`}
        xmin={-6}
        xmax={8}
        ymin={-1}
        ymax={9}
        passoX={2}
        passoY={2}
        curvas={[
          { f: (t) => (t < a ? a - t : null), cor: 'var(--color-coral)' },
          { f: (t) => (t >= a ? t - a : null), cor: 'var(--color-azul)' },
        ]}
      >
        {({ X, Y }) => <circle cx={X(x)} cy={Y(Math.abs(x - a))} r="5.5" fill={direita ? 'var(--color-azul)' : 'var(--color-coral)'} stroke="var(--color-texto)" strokeWidth="1.2" />}
      </Grafico>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="a (a dobra)" valor={a} min={-3} max={5} aoMudar={setA} />
        <Deslizante rotulo="x" valor={x} min={-5} max={7} aoMudar={setX} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {direita ? `x = ${num(x)} está na direita de ${num(a)} (ou em cima): vale a parte azul, x − a = ${num(x - a)}.` : `x = ${num(x)} está na esquerda de ${num(a)}: vale a parte coral, a − x = ${num(a - x)}.`}{' '}
        |x − a| = <strong>{num(Math.abs(x - a))}</strong>.
      </p>
    </div>
  )
}
