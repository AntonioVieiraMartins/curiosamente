import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Fatores aproximados, escolhidos para o total ficar perto da estimativa moderna (cerca de 30 m²) do intestino delgado
const niveis = [
  { nome: 'Pregas do intestino', fator: 3 },
  { nome: 'Vilosidades', fator: 6 },
  { nome: 'Microvilosidades', fator: 3.5 },
]
const TUBO_LISO = 0.5 // m², tubo sem dobras

export default function AreaDasVilosidades() {
  const [ligado, setLigado] = useState([false, false, false])
  const area = niveis.reduce((a, n, k) => (ligado[k] ? a * n.fator : a), TUBO_LISO)
  const maximo = niveis.reduce((a, n) => a * n.fator, TUBO_LISO)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Dobrar para caber: área de absorção</p>
      <div className="mt-3 h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`Área de absorção: ${area.toLocaleString('pt-BR')} metros quadrados`}>
        <div className="h-full" style={{ width: `${Math.max(1.5, (area / maximo) * 100)}%`, background: 'var(--color-verde)' }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {niveis.map((n, k) => (
          <label key={n.nome} className="flex min-h-[44px] items-center gap-2 rounded-full border border-borda px-4 text-[15px] font-semibold">
            <input type="checkbox" checked={ligado[k]} onChange={() => setLigado(ligado.map((v, j) => (j === k ? !v : v)))} />
            {n.nome} (×{n.fator.toLocaleString('pt-BR')})
          </label>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Área: <strong>{area.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} m²</strong>. Um tubo liso teria cerca de {TUBO_LISO.toLocaleString('pt-BR')} m². Com as dobras, o intestino delgado chega a algo perto de 30 m² (estimativa moderna). Os fatores são aproximados.
      </p>
    </div>
  )
}
