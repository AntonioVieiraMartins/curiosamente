import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'

// |f(x)| deixa o gráfico de f como está onde f é positiva e "rebate" para cima a parte negativa
export default function RebatendoOGrafico() {
  const [c, setC] = useState(4)
  const [rebater, setRebater] = useState(false)
  const f = (x: number) => x * x - c
  const g = (x: number) => Math.abs(f(x))
  const raiz = Math.sqrt(c)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Rebater a parte negativa</p>
      <Grafico
        aria={`Gráfico de f(x) = x² − ${c}${rebater ? ' e de |f(x)|' : ''}`}
        xmin={-5}
        xmax={5}
        ymin={-6}
        ymax={10}
        passoX={1}
        passoY={2}
        curvas={[
          { f, cor: 'var(--color-azul)', tracejado: rebater, largura: rebater ? 1.5 : 2.5 },
          ...(rebater ? [{ f: g, cor: 'var(--color-coral)' }] : []),
        ]}
      />
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Deslizante rotulo="c em f(x) = x² − c" valor={c} min={0} max={6} aoMudar={setC} />
        <button
          type="button"
          onClick={() => setRebater((r) => !r)}
          aria-pressed={rebater}
          className="min-h-[44px] self-end rounded-full bg-azul px-4 text-sm font-semibold text-white"
        >
          {rebater ? 'Mostrar só f(x)' : 'Aplicar o módulo: |f(x)|'}
        </button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {rebater
          ? c === 0
            ? 'Com c = 0, x² nunca é negativo: o módulo não muda nada.'
            : `O trecho de f abaixo do eixo (entre −${raiz.toFixed(2).replace('.', ',')} e ${raiz.toFixed(2).replace('.', ',')}) foi espelhado para cima. Agora |f(x)| nunca fica negativo.`
          : 'A curva azul é f(x) = x² − c. Ela passa por baixo do eixo x entre as duas raízes. Aperte o botão para aplicar o módulo.'}
      </p>
    </div>
  )
}
