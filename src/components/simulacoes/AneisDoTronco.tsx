import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Cada ano, o câmbio do tronco forma um anel: largo em anos de chuva, estreito em anos secos (ilustrativo).
function sorteia(n: number, semente: number) {
  const anos: boolean[] = []
  let x = semente
  for (let i = 0; i < n; i++) {
    x = (x * 9301 + 49297) % 233280
    anos.push(x / 233280 > 0.3)
  }
  return anos
}

export default function AneisDoTronco() {
  const [semente, setSemente] = useState(7)
  const [n] = useState(12)
  const [palpite, setPalpite] = useState('')
  const [ver, setVer] = useState(false)
  const anos = sorteia(n, semente)
  const raios = anos.map((_, k) => 6 + anos.slice(0, k + 1).reduce((s, chuva) => s + (chuva ? 4.5 : 1.8), 0))
  const secos = anos.filter((c) => !c).length
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantos anos tem esta árvore?</p>
      <svg viewBox="0 0 160 160" className="mx-auto mt-3 h-auto w-full max-w-[260px]" role="img" aria-label="Corte de um tronco com anéis">
        {[...raios].reverse().map((rr, k) => (
          <circle key={k} cx={80} cy={80} r={rr} fill={k % 2 === 0 ? 'color-mix(in srgb, var(--color-amarelo-escuro) 30%, white)' : 'color-mix(in srgb, var(--color-amarelo-escuro) 18%, white)'} stroke="color-mix(in srgb, var(--color-amarelo-escuro) 70%, black)" strokeWidth={0.8} />
        ))}
        <circle cx={80} cy={80} r={6} fill="color-mix(in srgb, var(--color-amarelo-escuro) 50%, white)" />
      </svg>
      <div className="mt-3 flex flex-wrap items-end gap-2">
        <label className="text-sm font-semibold">
          Seu palpite (anos)
          <input inputMode="numeric" value={palpite} onChange={(e) => setPalpite(e.target.value)} className="mt-1 block min-h-11 w-28 rounded-xl border border-borda bg-superficie px-3" />
        </label>
        <button type="button" onClick={() => setVer(true)} className="min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">Conferir</button>
        <button type="button" onClick={() => { setSemente((s) => s + 13); setVer(false); setPalpite('') }} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Outra árvore</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {ver
          ? <>São <strong>{n} anéis</strong>, então a árvore tem cerca de <strong>{n} anos</strong>{palpite.trim() === String(n) ? ' (você acertou!)' : ''}. Os anéis estreitos ({secos} deles) mostram anos secos, em que ela cresceu pouco. Cientistas usam isso para descobrir o clima de séculos atrás.</>
          : 'Conte os anéis do centro para fora: cada um é um ano de crescimento. Repare que alguns são bem mais finos.'}
      </p>
    </div>
  )
}
