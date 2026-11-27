import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo simples: a pressão cai pela metade a cada ~5,5 km (pressão = 101,3 · e^(−h/8000)); o oxigênio é sempre 21% do ar
const lugares = [
  { alt: 0, nome: 'nível do mar' },
  { alt: 760, nome: 'Belo Horizonte (cerca de 850 m)' },
  { alt: 2240, nome: 'Cidade do México (cerca de 2.240 m)' },
  { alt: 3640, nome: 'La Paz, Bolívia (cerca de 3.640 m)' },
  { alt: 8800, nome: 'topo do Everest (8.849 m)' },
]
export default function AlturaEOxigenio() {
  const [h, setH] = useState(0)
  const p = 101.3 * Math.exp(-h / 8000)
  const po2 = 0.21 * p
  const pct = Math.round((p / 101.3) * 100)
  const perto = lugares.reduce((a, l) => (Math.abs(l.alt - h) < Math.abs(a.alt - h) ? l : a))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O ar fica "mais fraco" lá em cima</p>
      <div className="mt-3 h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`Oxigênio disponível: ${pct}% do nível do mar`}>
        <div className="h-full" style={{ width: `${pct}%`, background: 'var(--color-azul)' }} />
      </div>
      <p className="mt-1 text-sm text-suave">A barra mostra a pressão do oxigênio em relação ao nível do mar.</p>
      <div className="mt-3">
        <Deslizante rotulo="Altitude (m)" valor={h} min={0} max={8800} passo={200} aoMudar={setH} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A {h.toLocaleString('pt-BR')} m (perto de: {perto.nome}), a pressão do ar é de cerca de {p.toFixed(0)} kPa. O oxigênio continua sendo 21% do ar, mas sua pressão parcial é de uns <strong>{po2.toFixed(1)} kPa</strong>, ou <strong>{pct}%</strong> do que há ao nível do mar. Por isso falta fôlego. Modelo simples e aproximado.
      </p>
    </div>
  )
}
