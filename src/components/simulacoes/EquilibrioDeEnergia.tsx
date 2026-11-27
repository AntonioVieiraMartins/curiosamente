import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Temperatura de equilíbrio de um planeta SEM efeito estufa: energia que entra = energia que sai.
// T = ((S · (1 − albedo)) / (4 · sigma)) elevado a 1/4, com S = 1.361 W/m² (constante solar).
export default function EquilibrioDeEnergia() {
  const [albedo, setAlbedo] = useState(30)
  const a = albedo / 100
  const S = 1361
  const sigma = 5.670374e-8
  const kelvin = ((S * (1 - a)) / (4 * sigma)) ** 0.25
  const celsius = kelvin - 273.15
  const absorvida = 100 - albedo
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Planeta sem efeito estufa: quanto sol ele reflete?</p>
      <div className="mt-3 flex h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`${albedo}% refletido, ${absorvida}% absorvido`}>
        <div style={{ width: `${albedo}%`, background: 'var(--color-azul)' }} />
        <div style={{ width: `${absorvida}%`, background: 'var(--color-amarelo)' }} />
      </div>
      <p className="mt-1 text-sm text-suave">Azul: luz refletida de volta ao espaço ({albedo}%). Amarelo: luz absorvida ({absorvida}%).</p>
      <div className="mt-3">
        <Deslizante rotulo="Refletividade do planeta (albedo, em %)" valor={albedo} min={0} max={80} passo={5} aoMudar={setAlbedo} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com {albedo}% de refletividade, o planeta sem atmosfera esfriaria até cerca de <strong>{celsius.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} °C</strong> ({kelvin.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} K). A Terra reflete cerca de 30%, e sem efeito estufa teria perto de −18 °C, e não os 15 °C de hoje.
      </p>
    </div>
  )
}
