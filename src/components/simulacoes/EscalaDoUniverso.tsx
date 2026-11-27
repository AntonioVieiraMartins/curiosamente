import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { cientifica, expoente, objetos } from '../../lib/escalas'

// Passeio do menor ao maior: cada passo sobe uma ordem de grandeza ou mais
export default function EscalaDoUniverso() {
  const [i, setI] = useState(7)
  const o = objetos[i]
  const e = expoente(o.metros)
  const largura = ((e + 15) / 42) * 100
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Do menor ao maior: passeio pelas escalas</p>
      <div className="mt-3">
        <Deslizante rotulo={`Objeto: ${o.nome}`} valor={i + 1} min={1} max={objetos.length} passo={1} aoMudar={(v) => setI(v - 1)} />
      </div>
      <div className="mt-3 h-4 rounded-full bg-fundo" role="img" aria-label={`Ordem de grandeza ${e}`}>
        <div className="h-full rounded-full bg-azul" style={{ width: `${Math.max(2, largura)}%` }} />
      </div>
      <p className="mt-1 text-sm text-suave">A barra vai de 10⁻¹⁵ m (próton) até 10²⁷ m (universo observável).</p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{o.nome}</strong>: cerca de <strong>{cientifica(o.metros, 1)} metros</strong>. Em decimal, {o.metros.toLocaleString('pt-BR', { maximumFractionDigits: 20, useGrouping: true })} m. O expoente {e} diz a ordem de grandeza: quantos zeros (ou casas) o número tem.
      </p>
    </div>
  )
}
