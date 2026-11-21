import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Um veneno que não se desfaz fica mais concentrado a cada nível (unidades inventadas)
const niveis = ['Água', 'Algas', 'Pequenos animais', 'Peixe pequeno', 'Peixe grande', 'Ave ou pessoa']

export default function Bioacumulacao() {
  const [fator, setFator] = useState(10)
  const [base, setBase] = useState(1)
  const valores = niveis.map((_, k) => base * fator ** k)
  const maximo = Math.log10(valores[valores.length - 1]) + 0.5
  const fmt = (v: number) => v.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Veneno que se acumula (escala de potências de 10)</p>
      <div className="mt-3 space-y-2">
        {niveis.map((n, k) => (
          <div key={n}>
            <p className="text-[13px] text-suave">{n}: <strong className="text-texto">{fmt(valores[k])}</strong> unidades</p>
            <div className="h-5 rounded-full bg-fundo" role="img" aria-label={`${n}: ${fmt(valores[k])}`}>
              <div className="h-full rounded-full bg-coral" style={{ width: `${Math.max(3, ((Math.log10(valores[k]) + 0.5) / maximo) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Veneno na água (unidades)" valor={base} min={1} max={10} passo={1} aoMudar={setBase} />
        <Deslizante rotulo="Vezes que concentra por nível" valor={fator} min={2} max={20} passo={1} aoMudar={setFator} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Quem está no topo tem {fmt(valores[5] / valores[0])} vezes mais veneno que a água. Pouco na água vira muito no topo da cadeia.
      </p>
    </div>
  )
}
