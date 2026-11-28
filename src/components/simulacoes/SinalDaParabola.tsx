import { useState } from 'react'
import { cartao } from '../ui/estilos'
import PlanoFuncao from './PlanoFuncao'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Estudo do sinal da parábola: onde f(x) > 0 (acima do eixo) e onde f(x) < 0 (abaixo), a partir das raízes e da concavidade
export default function SinalDaParabola() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(-2)
  const [c, setC] = useState(-3)
  const aa = a === 0 ? 0.5 : a
  const f = (x: number) => aa * x * x + b * x + c
  const delta = b * b - 4 * aa * c
  const xv = -b / (2 * aa)
  const yv = f(xv)
  const raizes = delta > 0 ? [(-b - Math.sqrt(delta)) / (2 * aa), (-b + Math.sqrt(delta)) / (2 * aa)].sort((p, q) => p - q) : delta === 0 ? [xv] : []
  const positivo = (x: number) => (f(x) > 0 ? f(x) : NaN)
  const negativo = (x: number) => (f(x) < 0 ? f(x) : NaN)

  let texto: string
  if (raizes.length === 2) {
    const [r1, r2] = raizes
    texto = aa > 0
      ? `f(x) > 0 para x < ${br(r1, 2)} ou x > ${br(r2, 2)}; f(x) < 0 entre ${br(r1, 2)} e ${br(r2, 2)}.`
      : `f(x) > 0 entre ${br(r1, 2)} e ${br(r2, 2)}; f(x) < 0 para x < ${br(r1, 2)} ou x > ${br(r2, 2)}.`
  } else if (raizes.length === 1) {
    texto = `A parábola só encosta no eixo em x = ${br(raizes[0], 2)}. Fora dele, f(x) é sempre ${aa > 0 ? 'positiva' : 'negativa'}.`
  } else {
    texto = `Sem raízes reais (Δ < 0): f(x) é ${aa > 0 ? 'positiva' : 'negativa'} para todo x.`
  }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Onde a parábola fica acima e abaixo do eixo x</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="a" valor={a} min={-2} max={2} passo={0.5} aoMudar={setA} />
        <Deslizante rotulo="b" valor={b} min={-4} max={4} aoMudar={setB} />
        <Deslizante rotulo="c" valor={c} min={-4} max={4} aoMudar={setC} />
      </div>
      <PlanoFuncao
        curvas={[{ f: positivo, cor: 'var(--color-azul)' }, { f: negativo, cor: 'var(--color-coral)' }]}
        xmin={-5} xmax={5} ymin={-6} ymax={6}
        pontos={raizes.map((x) => ({ x, y: 0, cor: 'var(--color-texto)' }))}
        rotuloAlt={`Parábola com a = ${aa}, b = ${b} e c = ${c}`}
      />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a === 0 ? '(a não pode ser 0 numa função quadrática; usando a = 0,5.) ' : ''}Δ = {br(delta, 2)}. Vértice em ({br(xv, 2)}; {br(yv, 2)}), então a imagem é y {aa > 0 ? '≥' : '≤'} {br(yv, 2)}. Azul: parte positiva; vermelho: parte negativa. <strong>{texto}</strong>
      </p>
    </div>
  )
}
