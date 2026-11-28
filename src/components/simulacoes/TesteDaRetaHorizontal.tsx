import { useState } from 'react'
import { cartao } from '../ui/estilos'
import PlanoFuncao from './PlanoFuncao'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Teste da reta horizontal: se alguma reta horizontal corta o gráfico em 2 ou mais pontos, a função não é injetora
const FUNCOES = [
  { nome: 'y = 2x + 1', f: (x: number) => 2 * x + 1, raizes: (y: number) => [(y - 1) / 2] },
  { nome: 'y = x²', f: (x: number) => x * x, raizes: (y: number) => (y < 0 ? [] : y === 0 ? [0] : [-Math.sqrt(y), Math.sqrt(y)]) },
  { nome: 'y = x³', f: (x: number) => x ** 3, raizes: (y: number) => [Math.cbrt(y)] },
  { nome: 'y = 2ˣ', f: (x: number) => 2 ** x, raizes: (y: number) => (y > 0 ? [Math.log2(y)] : []) },
]

export default function TesteDaRetaHorizontal() {
  const [i, setI] = useState(1)
  const [y, setY] = useState(2)
  const { nome, f, raizes } = FUNCOES[i]
  const xs = raizes(y).filter((x) => x >= -4 && x <= 4)
  const injetora = i !== 1

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Teste da reta horizontal</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Função">
        {FUNCOES.map((q, k) => (
          <button key={q.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{q.nome}</button>
        ))}
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Altura da reta horizontal (y)" valor={y} min={-3} max={8} passo={0.5} aoMudar={setY} />
      </div>
      <PlanoFuncao
        curvas={[{ f, cor: 'var(--color-azul)' }, { f: () => y, cor: 'var(--color-coral)', tracejada: true }]}
        xmin={-4} xmax={4} ymin={-4} ymax={9}
        pontos={xs.map((x) => ({ x, y, cor: 'var(--color-coral)' }))}
        rotuloAlt={`Gráfico de ${nome} com uma reta horizontal na altura ${y}`}
      />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A reta y = {br(y, 1)} corta o gráfico em <strong>{xs.length}</strong> {xs.length === 1 ? 'ponto' : 'pontos'}. {injetora
          ? 'Nenhuma altura corta mais de uma vez: cada saída vem de uma só entrada. A função é injetora.'
          : 'Em várias alturas a reta corta duas vezes (x e −x dão a mesma saída). Então y = x² não é injetora nos reais.'}
      </p>
    </div>
  )
}
