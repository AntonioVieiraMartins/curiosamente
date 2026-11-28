import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Balanceamento por tentativas: a pessoa mexe nos coeficientes e vê a contagem de átomos dos dois lados.
type Especie = { formula: string; atomos: Record<string, number> }
type Eq = { reagentes: Especie[]; produtos: Especie[]; resposta: number[] }
const EQS: Eq[] = [
  { reagentes: [{ formula: 'H₂', atomos: { H: 2 } }, { formula: 'O₂', atomos: { O: 2 } }], produtos: [{ formula: 'H₂O', atomos: { H: 2, O: 1 } }], resposta: [2, 1, 2] },
  { reagentes: [{ formula: 'N₂', atomos: { N: 2 } }, { formula: 'H₂', atomos: { H: 2 } }], produtos: [{ formula: 'NH₃', atomos: { N: 1, H: 3 } }], resposta: [1, 3, 2] },
  { reagentes: [{ formula: 'CH₄', atomos: { C: 1, H: 4 } }, { formula: 'O₂', atomos: { O: 2 } }], produtos: [{ formula: 'CO₂', atomos: { C: 1, O: 2 } }, { formula: 'H₂O', atomos: { H: 2, O: 1 } }], resposta: [1, 2, 1, 2] },
  { reagentes: [{ formula: 'Fe', atomos: { Fe: 1 } }, { formula: 'O₂', atomos: { O: 2 } }], produtos: [{ formula: 'Fe₂O₃', atomos: { Fe: 2, O: 3 } }], resposta: [4, 3, 2] },
  { reagentes: [{ formula: 'C₃H₈', atomos: { C: 3, H: 8 } }, { formula: 'O₂', atomos: { O: 2 } }], produtos: [{ formula: 'CO₂', atomos: { C: 1, O: 2 } }, { formula: 'H₂O', atomos: { H: 2, O: 1 } }], resposta: [1, 5, 3, 4] },
  { reagentes: [{ formula: 'Al', atomos: { Al: 1 } }, { formula: 'HCl', atomos: { H: 1, Cl: 1 } }], produtos: [{ formula: 'AlCl₃', atomos: { Al: 1, Cl: 3 } }, { formula: 'H₂', atomos: { H: 2 } }], resposta: [2, 6, 2, 3] },
]

function conta(lista: Especie[], coefs: number[]) {
  const total: Record<string, number> = {}
  lista.forEach((e, i) => Object.entries(e.atomos).forEach(([el, n]) => { total[el] = (total[el] || 0) + n * coefs[i] }))
  return total
}

export default function BalancearEquacao() {
  const [q, setQ] = useState(0)
  const eq = EQS[q]
  const n = eq.reagentes.length + eq.produtos.length
  const [coefs, setCoefs] = useState<number[]>(Array(n).fill(1))
  const cr = coefs.slice(0, eq.reagentes.length)
  const cp = coefs.slice(eq.reagentes.length)
  const esq = conta(eq.reagentes, cr)
  const dir = conta(eq.produtos, cp)
  const elementos = Object.keys({ ...esq, ...dir })
  const ok = elementos.every((el) => esq[el] === dir[el])
  const mdc = (a: number, b: number): number => (b === 0 ? a : mdc(b, a % b))
  const minimo = coefs.reduce(mdc) === 1
  const mudar = (i: number, d: number) => setCoefs(coefs.map((c, k) => (k === i ? Math.max(1, Math.min(12, c + d)) : c)))
  const trocar = (k: number) => { setQ(k); setCoefs(Array(EQS[k].reagentes.length + EQS[k].produtos.length).fill(1)) }
  const bloco = (lista: Especie[], inicio: number) => lista.map((e, i) => (
    <span key={e.formula} className="inline-flex items-center gap-1">
      {i > 0 && <span className="px-1">+</span>}
      <span className="inline-flex flex-col items-center">
        <button type="button" aria-label={`Aumentar coeficiente de ${e.formula}`} onClick={() => mudar(inicio + i, 1)} className="h-11 w-11 rounded-full border border-borda text-lg">+</button>
        <span className="font-serif text-xl"><strong className="text-azul">{coefs[inicio + i] > 1 ? coefs[inicio + i] : ''}</strong>{e.formula}</span>
        <button type="button" aria-label={`Diminuir coeficiente de ${e.formula}`} onClick={() => mudar(inicio + i, -1)} className="h-11 w-11 rounded-full border border-borda text-lg">−</button>
      </span>
    </span>
  ))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Balanceie a equação mexendo só nos coeficientes</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Equação">
        {EQS.map((_, k) => (
          <button key={k} type="button" aria-pressed={k === q} onClick={() => trocar(k)} className={`min-h-11 min-w-11 rounded-full border px-3 text-sm font-semibold ${k === q ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{k + 1}</button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {bloco(eq.reagentes, 0)}
        <span className="px-2 text-xl">→</span>
        {bloco(eq.produtos, eq.reagentes.length)}
      </div>
      <table className="mx-auto mt-4 text-sm">
        <thead><tr><th className="px-3 text-left">Átomo</th><th className="px-3">Reagentes</th><th className="px-3">Produtos</th></tr></thead>
        <tbody>
          {elementos.map((el) => (
            <tr key={el} className={esq[el] === dir[el] ? 'text-verde' : 'text-coral'}>
              <td className="px-3 font-mono font-semibold">{el}</td>
              <td className="px-3 text-center">{esq[el] || 0}</td>
              <td className="px-3 text-center">{dir[el] || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {ok && minimo ? <><strong>Balanceada!</strong> Cada tipo de átomo aparece o mesmo número de vezes dos dois lados, com os menores números inteiros.</>
          : ok ? 'Está balanceada, mas dá para dividir todos os coeficientes por um mesmo número. Procure os menores inteiros.'
          : 'Ainda não: os átomos em vermelho estão em número diferente dos dois lados. Dica: comece pelo elemento que aparece em menos substâncias, e deixe o O e o H para o fim.'}
      </p>
    </div>
  )
}
