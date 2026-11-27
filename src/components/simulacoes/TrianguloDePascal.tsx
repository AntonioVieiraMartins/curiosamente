import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Triângulo de Pascal: cada número é a soma dos dois de cima, e vale C(n, k)
export default function TrianguloDePascal() {
  const [linhas, setLinhas] = useState(7)
  const [escolha, setEscolha] = useState<[number, number]>([4, 2])
  const tri: number[][] = []
  for (let n = 0; n < linhas; n++) {
    const l: number[] = []
    for (let k = 0; k <= n; k++) l.push(k === 0 || k === n ? 1 : tri[n - 1][k - 1] + tri[n - 1][k])
    tri.push(l)
  }
  const [en, ek] = escolha[0] < linhas ? escolha : [linhas - 1, 0]
  const soma = tri[en].reduce((a, b) => a + b, 0)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Triângulo de Pascal</p>
      <div className="mt-3"><Deslizante rotulo="Linhas" valor={linhas} min={3} max={10} aoMudar={setLinhas} /></div>
      <div className="mt-3 overflow-x-auto rounded-2xl bg-fundo p-3">
        {tri.map((l, n) => (
          <div key={n} className="flex justify-center gap-1 py-0.5">
            {l.map((v, k) => (
              <button key={k} type="button" onClick={() => setEscolha([n, k])} aria-label={`Linha ${n}, posição ${k}: ${v}`} className={`min-h-9 min-w-9 rounded-lg px-1 text-sm font-semibold ${n === en && k === ek ? 'bg-azul text-white' : n === en ? 'bg-azul-claro' : 'bg-superficie'}`}>{v}</button>
            ))}
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Linha {en}, posição {ek}: <strong>C({en}, {ek}) = {tri[en][ek]}</strong>, a soma dos dois números acima dele.
        A linha {en} toda soma <strong>{soma}</strong> = 2<sup>{en}</sup>: é o total de subconjuntos de um grupo de {en} pessoas.
      </p>
    </div>
  )
}
