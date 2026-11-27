import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Princípio multiplicativo: cada escolha independente multiplica o total de combinações
export default function MontaOLook() {
  const [camisetas, setCamisetas] = useState(3)
  const [calcas, setCalcas] = useState(2)
  const [sapatos, setSapatos] = useState(2)
  const total = camisetas * calcas * sapatos
  const cores = ['var(--color-azul)', 'var(--color-coral)', 'var(--color-verde)', 'var(--color-amarelo)', 'var(--color-suave)']
  // mostra até 24 combinações como pequenos cartões
  const lista: { c: number; p: number; s: number }[] = []
  for (let c = 0; c < camisetas; c++) for (let p = 0; p < calcas; p++) for (let s = 0; s < sapatos; s++) lista.push({ c, p, s })

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Monte o look</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Camisetas" valor={camisetas} min={1} max={5} aoMudar={setCamisetas} />
        <Deslizante rotulo="Calças" valor={calcas} min={1} max={4} aoMudar={setCalcas} />
        <Deslizante rotulo="Sapatos" valor={sapatos} min={1} max={4} aoMudar={setSapatos} />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5 rounded-2xl bg-fundo p-3">
        {lista.slice(0, 80).map((l, i) => (
          <svg key={i} viewBox="0 0 24 30" width={24} height={30} aria-hidden="true">
            <rect x={4} y={1} width={16} height={10} rx={2} fill={cores[l.c % 5]} />
            <rect x={6} y={12} width={12} height={12} fill={cores[(l.p + 2) % 5]} opacity={0.8} />
            <rect x={4} y={25} width={16} height={4} rx={2} fill={cores[(l.s + 1) % 5]} />
          </svg>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {camisetas} × {calcas} × {sapatos} = <strong>{total} looks diferentes</strong>.
        {total > 80 ? ' (O desenho mostra só os 80 primeiros.)' : ''} Cada peça nova multiplica as opções, não soma.
      </p>
    </div>
  )
}
