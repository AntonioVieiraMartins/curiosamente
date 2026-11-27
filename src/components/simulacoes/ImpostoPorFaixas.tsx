import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { brl, pct } from './financas'

// Imposto progressivo (tabela inventada para estudo): cada faixa da renda paga a sua alíquota
const faixas = [
  { de: 0, ate: 2000, aliq: 0 },
  { de: 2000, ate: 4000, aliq: 0.1 },
  { de: 4000, ate: 7000, aliq: 0.2 },
  { de: 7000, ate: Infinity, aliq: 0.3 },
]
const imposto = (r: number) => faixas.reduce((s, f) => s + Math.max(Math.min(r, f.ate) - f.de, 0) * f.aliq, 0)

export default function ImpostoPorFaixas() {
  const [r, setR] = useState(5000)
  const t = imposto(r)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Imposto por faixas (tabela de exemplo)</p>
      <Grafico aria="Gráfico do imposto pela renda, em trechos de reta cada vez mais inclinados" xmin={0} xmax={10000} ymin={0} ymax={1800} passoX={2500} passoY={600} curvas={[{ f: imposto }]}>
        {({ X, Y }) => <circle cx={X(r)} cy={Y(t)} r="5" fill="var(--color-coral)" />}
      </Grafico>
      <div className="mt-3">
        <Deslizante rotulo="Renda do mês (R$)" valor={r} min={0} max={10000} passo={250} aoMudar={setR} />
      </div>
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        {faixas.map((f) => {
          const q = Math.max(Math.min(r, f.ate) - f.de, 0)
          return (
            <li key={f.de}>
              {f.ate === Infinity ? `Acima de ${brl(f.de)}` : `De ${brl(f.de)} a ${brl(f.ate)}`} ({pct(f.aliq, 0)}): {brl(q)} geram {brl(q * f.aliq)}
            </li>
          )
        })}
        <li className="pt-1">
          Imposto total: <strong>{brl(t)}</strong>. Fatia sobre a renda: <strong>{r === 0 ? '0%' : pct(t / r)}</strong>.
        </li>
      </ul>
    </div>
  )
}
