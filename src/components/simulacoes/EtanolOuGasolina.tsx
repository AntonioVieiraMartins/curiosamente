import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// O etanol rende cerca de 70% do que a gasolina rende por litro (regra prática, varia com o carro).
const RENDIMENTO = 0.7

export default function EtanolOuGasolina() {
  const [gas, setGas] = useState(6)
  const [eta, setEta] = useState(4)
  const razao = eta / gas
  const compensa = razao < RENDIMENTO
  const kmGas = 10
  const custoKmGas = gas / kmGas
  const custoKmEta = eta / (kmGas * RENDIMENTO)
  const fmt = (n: number, d = 2) => n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">No posto: etanol ou gasolina?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Gasolina (R$ por litro)" valor={gas} min={4} max={8} passo={0.1} aoMudar={(v) => setGas(Math.round(v * 10) / 10)} />
        <Deslizante rotulo="Etanol (R$ por litro)" valor={eta} min={2.5} max={6} passo={0.1} aoMudar={(v) => setEta(Math.round(v * 10) / 10)} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Etanol ÷ gasolina</p><p className="font-serif text-xl">{fmt(razao * 100, 0)}%</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Custo por km (gasolina)</p><p className="font-serif text-xl">R$ {fmt(custoKmGas)}</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Custo por km (etanol)</p><p className="font-serif text-xl">R$ {fmt(custoKmEta)}</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O etanol custa {fmt(razao * 100, 0)}% do preço da gasolina. {compensa ? <strong>Abaixo de 70%: o etanol compensa.</strong> : <strong>Acima de 70%: a gasolina compensa.</strong>} Por quê 70%? Cada litro de etanol libera menos energia (a molécula já tem oxigênio, está "meio queimada"), e o carro anda uns 30% menos com ele. Contas para um carro que faz {kmGas} km/L com gasolina; a regra é aproximada.
      </p>
    </div>
  )
}
