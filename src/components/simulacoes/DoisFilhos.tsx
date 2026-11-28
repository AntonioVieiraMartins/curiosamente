import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'

// Paradoxo dos dois filhos: a pista "pelo menos um é menino" deixa 3 casos (MM, MF, FM), e só 1 tem dois meninos
type Familia = [boolean, boolean] // true = menino
const PISTAS = {
  algum: 'Pelo menos um é menino',
  velho: 'O mais velho é menino',
} as const
type Pista = keyof typeof PISTAS

export default function DoisFilhos() {
  const [pista, setPista] = useState<Pista>('algum')
  const [fams, setFams] = useState<Familia[]>([])

  const gerar = (k: number) => {
    const novas: Familia[] = Array.from({ length: k }, () => [Math.random() < 0.5, Math.random() < 0.5])
    setFams((f) => [...f, ...novas])
  }
  const passa = (f: Familia) => (pista === 'algum' ? f[0] || f[1] : f[0])
  const filtradas = fams.filter(passa)
  const doisMeninos = filtradas.filter((f) => f[0] && f[1]).length
  const pct = filtradas.length ? ((doisMeninos / filtradas.length) * 100).toFixed(1).replace('.', ',') : '–'
  const amostra = fams.slice(-24)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Famílias com dois filhos: qual é a pista?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pista">
        {(Object.keys(PISTAS) as Pista[]).map((k) => (
          <button key={k} type="button" onClick={() => setPista(k)} aria-pressed={k === pista} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${k === pista ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{PISTAS[k]}</button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-6 gap-1 sm:grid-cols-8" aria-hidden>
        {amostra.map((f, i) => (
          <div key={i} className={`flex justify-center gap-0.5 rounded-lg p-1 font-mono text-xs font-bold ${passa(f) ? 'bg-azul-claro text-azul-texto' : 'bg-fundo text-suave opacity-50'}`}>
            <span>{f[0] ? 'M' : 'F'}</span><span>{f[1] ? 'M' : 'F'}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => gerar(24)} className={botaoPrimario}>+24 famílias</button>
        <button type="button" onClick={() => gerar(1000)} className={botaoPrimario}>+1000</button>
        <button type="button" onClick={() => setFams([])} className={botaoSecundario}>Zerar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fams.length === 0
          ? 'Gere famílias (M = menino, F = menina; a primeira letra é o filho mais velho). As que combinam com a pista ficam azuis.'
          : <>Famílias geradas: {fams.length}. Combinam com a pista: <strong>{filtradas.length}</strong>. Dessas, têm dois meninos: <strong>{doisMeninos}</strong> ({pct}%). {pista === 'algum' ? 'Sobram MM, MF e FM: a conta certa é 1/3.' : 'Sobram MM e MF: a conta certa é 1/2.'}</>}
      </p>
    </div>
  )
}
