import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Só uma parte da energia passa de um nível para o próximo (regra dos 10%, aproximada)
const niveis = ['Produtores', 'Consumidores primários', 'Consumidores secundários', 'Consumidores terciários', 'Consumidores quaternários']
const cor = ['var(--color-verde)', 'var(--color-amarelo)', 'var(--color-coral)', 'var(--color-azul)', 'var(--color-suave)']

export default function PiramideDeEnergia() {
  const [base, setBase] = useState(10000)
  const [taxa, setTaxa] = useState(10)
  const valores = niveis.map((_, k) => base * (taxa / 100) ** k)
  const fmt = (v: number) => (v >= 10 ? Math.round(v).toLocaleString('pt-BR') : v.toLocaleString('pt-BR', { maximumFractionDigits: 2 }))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pirâmide de energia (unidades de energia por ano)</p>
      <div className="mt-3 space-y-2">
        {valores.map((v, k) => (
          <div key={niveis[k]}>
            <p className="text-[13px] text-suave">{niveis[k]}: <strong className="text-texto">{fmt(v)}</strong></p>
            <div className="h-5 rounded-full bg-fundo" role="img" aria-label={`${niveis[k]}: ${fmt(v)}`}>
              <div className="h-full rounded-full" style={{ width: `${Math.max(1.5, (v / base) * 100)}%`, background: cor[k] }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Energia dos produtores" valor={base} min={1000} max={100000} passo={1000} aoMudar={setBase} />
        <Deslizante rotulo="% que passa para o próximo nível" valor={taxa} min={5} max={20} passo={1} aoMudar={setTaxa} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com {taxa}% passando, o terceiro nível de consumidores fica com {fmt(valores[3])}. Quanto mais para o topo, menos energia sobra, e por isso as cadeias têm poucos níveis.
      </p>
    </div>
  )
}
