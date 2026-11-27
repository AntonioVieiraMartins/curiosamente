import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Monta m × 10^n e mostra o número escrito por extenso, com a vírgula andando
const sobrescrito = (n: number) => String(n).split('').map((c) => ({ '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' } as Record<string, string>)[c] ?? c).join('')

export default function ConversorCientifico() {
  const [m, setM] = useState(4.5)
  const [n, setN] = useState(6)
  const valor = m * 10 ** n
  const decimal = valor.toLocaleString('pt-BR', { maximumFractionDigits: 15, useGrouping: true })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Notação científica: m × 10ⁿ</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="m (entre 1 e 10)" valor={m} min={1} max={9.9} passo={0.1} aoMudar={setM} />
        <Deslizante rotulo="Expoente n" valor={n} min={-9} max={12} passo={1} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {m.toLocaleString('pt-BR', { minimumFractionDigits: 1 })} × 10{sobrescrito(n)} = <strong>{decimal}</strong>.
        {' '}{n > 0 ? `A vírgula anda ${n} ${n === 1 ? 'casa' : 'casas'} para a direita (número grande).` : n < 0 ? `A vírgula anda ${-n} ${n === -1 ? 'casa' : 'casas'} para a esquerda (número pequeno).` : 'Com expoente 0, o número fica como está.'}
      </p>
    </div>
  )
}
