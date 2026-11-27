import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// A lenda do xadrez: 1 grão na casa 1, 2 na casa 2, 4 na casa 3... (PG de razão 2). BigInt para as contas ficarem exatas
const formata = (v: bigint) => v.toLocaleString('pt-BR')

export default function ArrozNasCasas() {
  const [casa, setCasa] = useState(10)
  const naCasa = 1n << BigInt(casa - 1)
  const total = (1n << BigInt(casa)) - 1n
  // cerca de 25 mg por grão; 1 tonelada = 1.000.000 g
  const toneladas = (Number(total) * 0.025) / 1e6

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A lenda do tabuleiro de xadrez</p>
      <div className="mx-auto mt-3 grid max-w-xs grid-cols-8 gap-0.5" role="img" aria-label={`Tabuleiro com as primeiras ${casa} casas pintadas`}>
        {Array.from({ length: 64 }, (_, i) => (
          <div key={i} className={`aspect-square rounded-sm ${i < casa ? 'bg-amarelo' : 'bg-borda'}`} />
        ))}
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Até a casa número" valor={casa} min={1} max={64} aoMudar={setCasa} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Na casa {casa}: 2^{casa - 1} = <strong>{formata(naCasa)}</strong> grãos. Soma até ela: 2^{casa} − 1 = <strong>{formata(total)}</strong> grãos
        {toneladas >= 1 ? `, uns ${toneladas.toLocaleString('pt-BR', { maximumFractionDigits: 3, notation: toneladas > 1e9 ? 'scientific' : 'standard' })} toneladas de arroz (supondo 25 mg por grão).` : '.'}
      </p>
    </div>
  )
}
