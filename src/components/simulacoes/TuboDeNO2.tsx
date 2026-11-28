import { useState } from 'react'
import { cartao } from '../ui/estilos'

// 2 NO₂ (castanho) ⇌ N₂O₄ (incolor), ΔH < 0 no sentido direto. Fração de NO₂ ilustrativa conforme a temperatura e a pressão.
const BANHOS = [
  { nome: 'Gelo (0 °C)', fNO2: 0.1 },
  { nome: 'Ambiente (25 °C)', fNO2: 0.3 },
  { nome: 'Água fervendo (100 °C)', fNO2: 0.85 },
]

export default function TuboDeNO2() {
  const [banho, setBanho] = useState(1)
  const [apertado, setApertado] = useState(false)
  // apertar (mais pressão) favorece o lado com menos mols de gás: N₂O₄
  const f = Math.max(0.03, BANHOS[banho].fNO2 * (apertado ? 0.6 : 1))
  const cor = `color-mix(in srgb, var(--color-amarelo-escuro) ${Math.round(f * 100)}%, white)`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">2 NO₂ (castanho) ⇌ N₂O₄ (incolor)</p>
      <svg viewBox="0 0 120 120" className="mx-auto mt-3 h-auto w-full max-w-[180px]" role="img" aria-label={`Tubo com cor castanha em ${Math.round(f * 100)} por cento`}>
        <rect x={45} y={10} width={30} height={apertado ? 70 : 100} rx={14} fill={cor} stroke="var(--color-borda)" strokeWidth={2} className="transition-all duration-700" />
        {apertado && <rect x={40} y={80} width={40} height={8} rx={3} fill="var(--color-texto)" />}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Banho">
        {BANHOS.map((b, k) => (
          <button key={b.nome} type="button" aria-pressed={k === banho} onClick={() => setBanho(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === banho ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{b.nome}</button>
        ))}
      </div>
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={apertado} onChange={(e) => setApertado(e.target.checked)} className="h-5 w-5 accent-[var(--color-coral)]" />
        Apertar o êmbolo (aumentar a pressão)
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Cerca de <strong>{Math.round(f * 100)}%</strong> das moléculas estão como NO₂ (castanho).{' '}
        {banho === 2 ? 'No quente, o equilíbrio vai para o lado que absorve calor (o NO₂): a cor escurece.' : banho === 0 ? 'No frio, o equilíbrio vai para o lado que libera calor (o N₂O₄): a cor quase some.' : 'À temperatura ambiente, há uma mistura dos dois.'}{' '}
        {apertado ? 'Com mais pressão, o equilíbrio vai para o lado com menos moléculas de gás (1 N₂O₄ contra 2 NO₂), e a fração de NO₂ cai.' : ''} Valores ilustrativos.
      </p>
    </div>
  )
}
