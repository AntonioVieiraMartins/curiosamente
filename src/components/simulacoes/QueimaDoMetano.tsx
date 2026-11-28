import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// CH₄ + 2 O₂ → CO₂ + 2 H₂O. Massas molares: CH₄ 16, O₂ 32, CO₂ 44, H₂O 18 g/mol.
// Volume molar de gás a 25 °C e 1 atm: cerca de 24,5 L/mol.
export default function QueimaDoMetano() {
  const [g, setG] = useState(16)
  const mol = g / 16
  const linhas = [
    { nome: 'CH₄ (gás natural)', coef: 1, M: 16 },
    { nome: 'O₂ (do ar)', coef: 2, M: 32 },
    { nome: 'CO₂', coef: 1, M: 44 },
    { nome: 'H₂O', coef: 2, M: 18 },
  ]
  const fmt = (v: number) => v.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Da massa ao mol e de volta: queimando metano</p>
      <p className="mt-3 text-center font-serif text-xl">CH₄ + 2 O₂ → CO₂ + 2 H₂O</p>
      <Deslizante rotulo="Massa de metano queimada (g)" valor={g} min={8} max={160} passo={8} aoMudar={setG} />
      <table className="mt-3 w-full text-sm">
        <thead><tr className="text-left"><th className="py-1">Substância</th><th>mol</th><th>massa</th><th>volume (gás, 25 °C)</th></tr></thead>
        <tbody>
          {linhas.map((l) => {
            const n = mol * l.coef
            return (
              <tr key={l.nome} className="border-t border-borda">
                <td className="py-1 font-semibold">{l.nome}</td>
                <td>{fmt(n)}</td>
                <td>{fmt(n * l.M)} g</td>
                <td>{l.nome.startsWith('H₂O') ? 'líquido ao esfriar' : `${fmt(n * 24.5)} L`}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fmt(g)} g de metano são {fmt(mol)} mol. Pela equação, cada mol de CH₄ gasta 2 mol de O₂ e forma 1 mol de CO₂ e 2 mol de água. Repare: a massa dos reagentes ({fmt(mol * 16 + mol * 64)} g) é igual à dos produtos ({fmt(mol * 44 + mol * 36)} g). O caminho é sempre: massa → mol → proporção da equação → mol → massa.
      </p>
    </div>
  )
}
