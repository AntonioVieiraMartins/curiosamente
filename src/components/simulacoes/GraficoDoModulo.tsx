import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { num } from './geo/coords'

// y = k·|x − a| + c: a ponta do V anda com a e c, e o k abre ou fecha o V
export default function GraficoDoModulo() {
  const [k, setK] = useState(1)
  const [a, setA] = useState(0)
  const [c, setC] = useState(0)
  const f = (x: number) => k * Math.abs(x - a) + c

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O gráfico em V</p>
      <Grafico aria={`Gráfico de y = ${k}·|x − ${a}| + ${c}`} xmin={-8} xmax={8} ymin={-6} ymax={10} passoX={2} passoY={2} curvas={[{ f, cor: 'var(--color-azul)' }]}>
        {({ X, Y }) => <circle cx={X(a)} cy={Y(c)} r="4.5" fill="var(--color-coral)" />}
      </Grafico>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="k (abertura do V)" valor={k} min={-3} max={3} passo={0.5} aoMudar={setK} />
        <Deslizante rotulo="a (anda para o lado)" valor={a} min={-5} max={5} aoMudar={setA} />
        <Deslizante rotulo="c (sobe ou desce)" valor={c} min={-5} max={5} aoMudar={setC} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        y = {num(k)}·|x − {num(a)}| + {num(c)}. A <strong>ponta</strong> do V está em ({num(a)}; {num(c)}).{' '}
        {k > 0 ? 'Com k positivo o V fica de pé (abre para cima).' : k < 0 ? 'Com k negativo o V vira de cabeça para baixo.' : 'Com k = 0 vira uma reta horizontal.'}
      </p>
    </div>
  )
}
