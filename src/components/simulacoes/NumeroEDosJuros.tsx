import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// O número e aparece quando os juros de 100% ao ano são divididos em pedaços cada vez menores: (1 + 1/n)ⁿ → 2,718...
const PASSOS = [
  { n: 1, nome: '1 vez por ano' },
  { n: 2, nome: 'a cada semestre' },
  { n: 4, nome: 'a cada trimestre' },
  { n: 12, nome: 'todo mês' },
  { n: 52, nome: 'toda semana' },
  { n: 365, nome: 'todo dia' },
  { n: 8760, nome: 'toda hora' },
  { n: 525600, nome: 'todo minuto' },
]

export default function NumeroEDosJuros() {
  const [i, setI] = useState(0)
  const { n, nome } = PASSOS[i]
  const v = Math.pow(1 + 1 / n, n)
  const largura = (x: number) => `${((x - 1.9) / (2.8 - 1.9)) * 100}%`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">R$ 1 a 100% ao ano: e se os juros forem pagos em pedaços?</p>
      <div className="mt-3">
        <Deslizante rotulo={`Juros pagos ${nome} (n = ${n.toLocaleString('pt-BR')})`} valor={i} min={0} max={PASSOS.length - 1} aoMudar={setI} />
      </div>
      <div className="relative mt-4 h-8 rounded-full bg-fundo" aria-hidden>
        <div className="h-8 rounded-full bg-azul transition-all" style={{ width: largura(v) }} />
        <div className="absolute top-0 h-8 w-0.5 bg-coral" style={{ left: largura(Math.E) }} />
      </div>
      <div className="mt-1 flex justify-between text-xs text-suave"><span>R$ 1,90</span><span className="text-coral">e ≈ 2,718</span><span>R$ 2,80</span></div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com os juros divididos em {n.toLocaleString('pt-BR')} pedaços de {n === 1 ? '100%' : `100% ÷ ${n.toLocaleString('pt-BR')}`}, R$ 1 vira (1 + 1/{n.toLocaleString('pt-BR')})<sup>{n.toLocaleString('pt-BR')}</sup> ≈ <strong>R$ {br(v, 6)}</strong>. {i < 3 ? 'Dividir mais vezes rende mais...' : 'Mas o ganho quase para: o valor encosta num limite, o número e ≈ 2,71828, e nunca passa dele.'}
      </p>
    </div>
  )
}
