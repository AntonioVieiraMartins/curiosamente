import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { num } from './geo/coords'

// f(x) = x² se x < 0; 2x se 0 ≤ x < 3; 6 se x ≥ 3. Descobrir em qual "casa" o x cai antes de calcular
const regra = (x: number) => (x < 0 ? 0 : x < 3 ? 1 : 2)
const valor = (x: number) => (x < 0 ? x * x : x < 3 ? 2 * x : 6)
const nomes = ['x² (para x menor que 0)', '2x (para x de 0 até antes de 3)', '6 (para x a partir de 3)']
const cores = ['var(--color-coral)', 'var(--color-azul)', 'var(--color-verde)']

export default function AvaliadorPorPartes() {
  const [x, setX] = useState(-2)
  const r = regra(x)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Qual regra vale para o seu x?</p>
      <Grafico
        aria="Gráfico por partes: parábola à esquerda, reta no meio e trecho horizontal à direita"
        xmin={-4}
        xmax={7}
        ymin={-1}
        ymax={9}
        passoX={1}
        passoY={2}
        curvas={[
          { f: (t) => (t < 0 ? t * t : null), cor: cores[0] },
          { f: (t) => (t >= 0 && t < 3 ? 2 * t : null), cor: cores[1] },
          { f: (t) => (t >= 3 ? 6 : null), cor: cores[2] },
        ]}
      >
        {({ X, Y }) => <circle cx={X(x)} cy={Y(valor(x))} r="5.5" fill={cores[r]} stroke="var(--color-texto)" strokeWidth="1.2" />}
      </Grafico>
      <div className="mt-3">
        <Deslizante rotulo="x" valor={x} min={-3} max={6} passo={0.5} aoMudar={setX} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        x = {num(x)} cai na regra <strong>{nomes[r]}</strong>. Então f({num(x)}) = <strong>{num(valor(x))}</strong>.
      </p>
    </div>
  )
}
