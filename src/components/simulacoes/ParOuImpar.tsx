import { useState } from 'react'
import { cartao } from '../ui/estilos'
import PlanoFuncao from './PlanoFuncao'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Par: f(−x) = f(x) (espelho no eixo y). Ímpar: f(−x) = −f(x) (giro de meia volta em torno da origem).
const FUNCOES = [
  { nome: 'x²', f: (x: number) => x * x, tipo: 'par' },
  { nome: 'x³', f: (x: number) => x ** 3, tipo: 'ímpar' },
  { nome: 'x² − 2', f: (x: number) => x * x - 2, tipo: 'par' },
  { nome: 'x³ − 3x', f: (x: number) => x ** 3 - 3 * x, tipo: 'ímpar' },
  { nome: 'x + 1', f: (x: number) => x + 1, tipo: 'nem par nem ímpar' },
] as const

export default function ParOuImpar() {
  const [i, setI] = useState(0)
  const [a, setA] = useState(1.5)
  const { nome, f, tipo } = FUNCOES[i]
  const fa = f(a)
  const fma = f(-a)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Compare f(x) com f(−x)</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Função">
        {FUNCOES.map((q, k) => (
          <button key={q.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>f(x) = {q.nome}</button>
        ))}
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Valor de x" valor={a} min={0} max={2} passo={0.25} aoMudar={setA} />
      </div>
      <PlanoFuncao
        curvas={[{ f, cor: 'var(--color-azul)' }]}
        xmin={-3} xmax={3} ymin={-5} ymax={5}
        pontos={[
          { x: a, y: fa, cor: 'var(--color-azul)', rotulo: 'x' },
          { x: -a, y: fma, cor: 'var(--color-coral)', rotulo: '−x' },
        ]}
        rotuloAlt={`Gráfico de f(x) = ${nome}, com os pontos em x e em menos x`}
      />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        f({br(a, 2)}) = <strong>{br(fa, 3)}</strong> e f(−{br(a, 2)}) = <strong>{br(fma, 3)}</strong>. {tipo === 'par'
          ? 'Os dois valores são iguais: a função é par, e o gráfico é um espelho no eixo y.'
          : tipo === 'ímpar'
            ? 'Os valores são opostos: a função é ímpar, e o gráfico dá meia volta em torno da origem e cai em cima de si mesmo.'
            : 'Nem iguais nem opostos (para x ≠ 0): essa função não é par nem ímpar.'}
      </p>
    </div>
  )
}
