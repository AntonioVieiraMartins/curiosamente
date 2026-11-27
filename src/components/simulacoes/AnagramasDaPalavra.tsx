import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Permutações: n! para letras diferentes; divide-se pelas repetições quando há letras iguais
const fat = (n: number): number => (n <= 1 ? 1 : n * fat(n - 1))
const PALAVRAS = ['AMOR', 'ROMA', 'BANANA', 'ARARA', 'MATEMATICA', 'CASA']

export default function AnagramasDaPalavra() {
  const [palavra, setPalavra] = useState('BANANA')
  const letras = palavra.split('')
  const cont: Record<string, number> = {}
  letras.forEach((l) => { cont[l] = (cont[l] ?? 0) + 1 })
  const total = Object.values(cont).reduce((acc, k) => acc / fat(k), fat(letras.length))
  const rep = Object.entries(cont).filter(([, k]) => k > 1)
  const formato = (n: number) => n.toLocaleString('pt-BR')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Anagramas de uma palavra</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {PALAVRAS.map((p) => (
          <button key={p} type="button" onClick={() => setPalavra(p)} aria-pressed={p === palavra} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${p === palavra ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{p}</button>
        ))}
      </div>
      <p className="mt-3 text-center font-serif text-3xl tracking-[0.3em]">{palavra}</p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {letras.length} letras: {letras.length}! = <strong>{formato(fat(letras.length))}</strong> se todas fossem diferentes.
        {rep.length > 0 ? <> Como {rep.map(([l, k]) => `${l} aparece ${k} vezes`).join(' e ')}, divide-se por {rep.map(([, k]) => `${k}!`).join(' × ')}: </> : ' Nenhuma letra se repete: '}
        <strong>{formato(total)} anagramas</strong>.
      </p>
    </div>
  )
}
