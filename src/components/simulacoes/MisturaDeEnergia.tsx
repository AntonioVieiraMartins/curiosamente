import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Emissões médias aproximadas por kWh, ao longo da vida da usina (ordem de grandeza, IPCC):
// carvão 820 g, gás 490 g, hidrelétrica 24 g, solar e eólica cerca de 30 g.
const fontes = [
  { nome: 'Carvão', g: 820 },
  { nome: 'Gás natural', g: 490 },
  { nome: 'Hidrelétrica', g: 24 },
  { nome: 'Solar e eólica', g: 30 },
]

export default function MisturaDeEnergia() {
  const [p, setP] = useState([20, 20, 40, 20])
  const total = p.reduce((a, b) => a + b, 0)
  const media = total === 0 ? 0 : p.reduce((acc, v, i) => acc + v * fontes[i].g, 0) / total
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Mistura de energia elétrica (os valores são pesos)</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {fontes.map((f, i) => (
          <Deslizante key={f.nome} rotulo={`${f.nome} (${f.g} g de CO₂ por kWh)`} valor={p[i]} min={0} max={100} passo={5} aoMudar={(v) => setP((a) => a.map((x, k) => (k === i ? v : x)))} />
        ))}
      </div>
      <div className="mt-3 h-6 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`Média de ${Math.round(media)} gramas por kWh`}>
        <div className="h-full rounded-full bg-coral" style={{ width: `${Math.min(100, (media / 820) * 100)}%` }} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {total === 0 ? 'Escolha pesos para as fontes.' : <>Mistura de {p.map((v, i) => `${Math.round((v / total) * 100)}% ${fontes[i].nome.toLowerCase()}`).join(', ')}. Média: <strong>{Math.round(media)} g de CO₂ por kWh</strong>. Uma casa de 200 kWh por mês emitiria cerca de {((media * 200) / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} kg de CO₂ por mês só com a luz.</>}
      </p>
    </div>
  )
}
