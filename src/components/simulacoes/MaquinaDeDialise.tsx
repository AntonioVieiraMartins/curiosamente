import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Hemodiálise simplificada: o sangue passa ao lado de um líquido limpo, separados por uma membrana.
// A ureia passa por difusão do lado mais concentrado para o menos concentrado. Cada "rodada" é uma passagem.
export default function MaquinaDeDialise() {
  const [rodadas, setRodadas] = useState(0)
  const [trocar, setTrocar] = useState(true)
  // ureia no sangue começa em 100 (unidades). Sem trocar o líquido, os dois lados se igualam em 50.
  let sangue = 100
  let liquido = 0
  for (let i = 0; i < rodadas; i++) {
    const passa = (sangue - liquido) * 0.25
    sangue -= passa
    liquido = trocar ? 0 : liquido + passa
  }
  const bolinhas = (n: number, x0: number) =>
    Array.from({ length: Math.round(n / 5) }, (_, i) => <circle key={i} cx={x0 + (i % 4) * 14 + 10} cy={18 + Math.floor(i / 4) * 14} r={4} fill="var(--color-coral)" />)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Como a hemodiálise limpa o sangue</p>
      <svg viewBox="0 0 300 100" className="mt-3 h-auto w-full" role="img" aria-label={`Ureia: ${sangue.toFixed(0)} no sangue e ${liquido.toFixed(0)} no líquido`}>
        <rect x={20} y={6} width={120} height={88} rx={8} fill="color-mix(in srgb, var(--color-coral) 10%, white)" stroke="var(--color-coral)" />
        <rect x={160} y={6} width={120} height={88} rx={8} fill="var(--color-azul-claro)" stroke="var(--color-azul)" />
        <line x1={150} y1={6} x2={150} y2={94} stroke="var(--color-texto)" strokeWidth={2} strokeDasharray="4 4" />
        {bolinhas(sangue, 24)}
        {bolinhas(liquido, 164)}
      </svg>
      <p className="mt-1 flex justify-between text-sm text-suave"><span>Sangue do paciente</span><span>Líquido da máquina</span></p>
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={trocar} onChange={(e) => { setTrocar(e.target.checked); setRodadas(0) }} className="h-5 w-5 accent-[var(--color-azul)]" />
        Trocar o líquido o tempo todo (ele sempre chega limpo)
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => setRodadas((r) => r + 1)} className="min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">Passar o sangue mais uma vez</button>
        <button type="button" onClick={() => setRodadas(0)} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Depois de {rodadas} {rodadas === 1 ? 'passagem' : 'passagens'}, a ureia no sangue está em <strong>{sangue.toFixed(0)}%</strong> do começo.{' '}
        {trocar ? 'Como o líquido chega sempre limpo, a ureia continua saindo por difusão, até o sangue ficar quase limpo.' : 'Sem trocar o líquido, os dois lados ficam iguais (perto de 50%) e a limpeza para: a difusão só acontece enquanto há diferença de concentração.'}{' '}
        Por isso a máquina usa muitos litros de líquido novo em cada sessão. Modelo simplificado.
      </p>
    </div>
  )
}
