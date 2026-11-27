import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { brl } from './financas'

// Tarifa por faixas (valores inventados, só para estudar): cada kWh custa mais conforme o consumo sobe
const faixas = [
  { de: 0, ate: 100, preco: 0.6 },
  { de: 100, ate: 220, preco: 0.8 },
  { de: 220, ate: Infinity, preco: 1.1 },
]
const custo = (k: number) => faixas.reduce((s, f) => s + Math.max(Math.min(k, f.ate) - f.de, 0) * f.preco, 0)

export default function ContaDeLuzPorFaixas() {
  const [k, setK] = useState(150)
  const c = custo(k)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Conta de luz por faixas (valores de exemplo)</p>
      <Grafico aria="Gráfico do custo da conta de luz pelo consumo, com três trechos de retas" xmin={0} xmax={400} ymin={0} ymax={360} passoX={100} passoY={90} curvas={[{ f: custo }]}>
        {({ X, Y }) => (
          <>
            <circle cx={X(k)} cy={Y(c)} r="5" fill="var(--color-coral)" />
            {[100, 220].map((q) => (
              <line key={q} x1={X(q)} y1={Y(0)} x2={X(q)} y2={Y(360)} stroke="var(--color-suave)" strokeDasharray="3 3" strokeWidth="0.8" />
            ))}
          </>
        )}
      </Grafico>
      <div className="mt-3">
        <Deslizante rotulo="Consumo do mês (kWh)" valor={k} min={0} max={400} passo={5} aoMudar={setK} />
      </div>
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        {faixas.map((f) => {
          const q = Math.max(Math.min(k, f.ate) - f.de, 0)
          return (
            <li key={f.de}>
              {f.ate === Infinity ? `Acima de ${f.de} kWh` : `De ${f.de} a ${f.ate} kWh`} a {brl(f.preco)}: {q} kWh = {brl(q * f.preco)}
            </li>
          )
        })}
        <li className="pt-1">
          Total: <strong>{brl(c)}</strong>
        </li>
      </ul>
    </div>
  )
}
