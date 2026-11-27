import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { num } from './geo/coords'

// Duas retas coladas em x = c. Com salto zero, dá para desenhar sem tirar o lápis do papel
export default function SaltoNoGrafico() {
  const [c, setC] = useState(1)
  const [s, setS] = useState(2)
  const esq = (t: number) => t / 2 + 1
  const dir = (t: number) => t / 2 + 1 + s

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Bolinha vazia, bolinha cheia</p>
      <Grafico
        aria="Duas semirretas que se encontram em x igual a c, com a bolinha vazia na esquerda e a cheia na direita"
        xmin={-5}
        xmax={5}
        ymin={-4}
        ymax={8}
        passoX={1}
        passoY={2}
        curvas={[
          { f: (t) => (t < c ? esq(t) : null), cor: 'var(--color-azul)' },
          { f: (t) => (t >= c ? dir(t) : null), cor: 'var(--color-coral)' },
        ]}
      >
        {({ X, Y }) => (
          <>
            <circle cx={X(c)} cy={Y(esq(c))} r="4.5" fill="var(--color-fundo)" stroke="var(--color-azul)" strokeWidth="2" />
            <circle cx={X(c)} cy={Y(dir(c))} r="4.5" fill="var(--color-coral)" />
          </>
        )}
      </Grafico>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Onde troca a regra (c)" valor={c} min={-3} max={3} aoMudar={setC} />
        <Deslizante rotulo="Salto entre os pedaços" valor={s} min={-3} max={3} aoMudar={setS} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Chegando pela esquerda, f chega perto de {num(esq(c))}. No ponto, f({num(c)}) = {num(dir(c))}.{' '}
        {s === 0 ? (
          <strong>Os dois valores são iguais: o gráfico não tem buraco nem pulo.</strong>
        ) : (
          <strong>Os valores são diferentes: o gráfico dá um pulo de {num(s)} em x = {num(c)}.</strong>
        )}
      </p>
    </div>
  )
}
