import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { cientifica, objetos } from '../../lib/escalas'

// Quantas vezes um é maior que o outro, e em quantas ordens de grandeza (potências de 10)
export default function OrdemDeGrandeza() {
  const [a, setA] = useState(7)
  const [b, setB] = useState(10)
  const oa = objetos[a], ob = objetos[b]
  const razao = ob.metros / oa.metros
  const ordens = Math.log10(razao)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Comparando tamanhos</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo={`Primeiro: ${oa.nome}`} valor={a + 1} min={1} max={objetos.length} passo={1} aoMudar={(v) => setA(v - 1)} />
        <Deslizante rotulo={`Segundo: ${ob.nome}`} valor={b + 1} min={1} max={objetos.length} passo={1} aoMudar={(v) => setB(v - 1)} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a === b ? 'Escolha dois itens diferentes.' : <>
          {ob.nome} ({cientifica(ob.metros, 1)} m) ÷ {oa.nome} ({cientifica(oa.metros, 1)} m) ≈ <strong>{cientifica(Math.abs(razao >= 1 ? razao : 1 / razao), 1)}</strong>.{' '}
          {razao >= 1 ? `O segundo é` : `O primeiro é`} maior, por cerca de <strong>{Math.abs(ordens).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} ordens de grandeza</strong> (cada ordem é um fator de 10).
        </>}
      </p>
    </div>
  )
}
