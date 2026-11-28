import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Recomendação comum: a mochila não deve passar de cerca de 10% do peso de quem a carrega.
export default function PesoDaMochila() {
  const [corpo, setCorpo] = useState(40)
  const [mochila, setMochila] = useState(6)
  const [umaAlca, setUmaAlca] = useState(false)
  const limite = corpo * 0.1
  const pct = (mochila / corpo) * 100
  const passou = mochila > limite
  const inclina = Math.min(25, Math.max(0, (pct - 5) * 1.6)) + (umaAlca ? 8 : 0)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A mochila está pesada demais?</p>
      <svg viewBox="0 0 200 130" className="mx-auto mt-3 h-auto w-full max-w-[280px]" role="img" aria-label={`Corpo inclinado ${inclina.toFixed(0)} graus`}>
        <g transform={`rotate(${umaAlca ? -inclina / 2 : inclina} 100 120)`}>
          <line x1={100} y1={120} x2={100} y2={40} stroke="var(--color-texto)" strokeWidth={4} strokeLinecap="round" />
          <circle cx={100} cy={28} r={12} fill="var(--color-fundo)" stroke="var(--color-texto)" strokeWidth={3} />
          <rect x={umaAlca ? 104 : 74} y={46} width={22} height={14 + mochila * 2} rx={5} fill={passou ? 'var(--color-coral)' : 'var(--color-verde)'} />
        </g>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Seu peso (kg)" valor={corpo} min={20} max={80} passo={5} aoMudar={setCorpo} />
        <Deslizante rotulo="Peso da mochila (kg)" valor={mochila} min={1} max={12} aoMudar={setMochila} />
      </div>
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={umaAlca} onChange={(e) => setUmaAlca(e.target.checked)} className="h-5 w-5 accent-[var(--color-coral)]" />
        Carregar numa alça só
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A mochila tem <strong>{pct.toFixed(0)}%</strong> do seu peso. O limite recomendado seria uns <strong>{limite.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} kg</strong>.{' '}
        {passou ? 'Passou do limite: o corpo se inclina para compensar, e a coluna e os ombros trabalham demais.' : 'Dentro do limite.'}{' '}
        {umaAlca ? 'Numa alça só, o peso puxa um lado e a coluna entorta para o outro. Use as duas alças.' : ''}
      </p>
    </div>
  )
}
