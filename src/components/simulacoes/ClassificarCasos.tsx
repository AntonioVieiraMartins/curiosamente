import { useState } from 'react'
import { cartao } from '../ui/estilos'

type Caso = { nome: string; certa: number; explica: string }
type Props = { titulo: string; categorias: string[]; casos: Caso[] }

// Jogo de classificar: a pessoa escolhe a categoria de cada caso e vê na hora se acertou e por quê.
// Recebe os dados por props para servir a várias cápsulas.
export default function ClassificarCasos({ titulo, categorias, casos }: Props) {
  const [i, setI] = useState(0)
  const [escolha, setEscolha] = useState<number | null>(null)
  const [acertos, setAcertos] = useState(0)
  const [feitos, setFeitos] = useState(0)
  const caso = casos[i]

  function escolher(k: number) {
    if (escolha !== null) return
    setEscolha(k)
    setFeitos((f) => f + 1)
    if (k === caso.certa) setAcertos((a) => a + 1)
  }
  function proximo() {
    setI((i + 1) % casos.length)
    setEscolha(null)
  }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">{titulo}</p>
      <p className="mt-3 rounded-2xl bg-fundo p-4 text-center font-serif text-xl">{caso.nome}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Categorias">
        {categorias.map((c, k) => {
          const marca = escolha === null ? 'border-borda bg-superficie' : k === caso.certa ? 'border-verde bg-verde text-white' : k === escolha ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie opacity-60'
          return (
            <button key={c} type="button" onClick={() => escolher(k)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${marca}`}>{c}</button>
          )
        })}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {escolha === null ? 'Escolha uma categoria.' : <><strong>{escolha === caso.certa ? 'Certo!' : `Era: ${categorias[caso.certa]}.`}</strong> {caso.explica}</>}
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-suave">Acertos: {acertos} de {feitos} · caso {i + 1} de {casos.length}</span>
        <button type="button" onClick={proximo} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Próximo caso</button>
      </div>
    </div>
  )
}
