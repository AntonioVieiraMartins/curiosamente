import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Inércia: o carro freia e o passageiro (sem cinto) continua na velocidade que tinha
export default function FreadaDoCarro() {
  const [freio, setFreio] = useState(5) // desaceleração do carro (m/s²)
  const [cinto, setCinto] = useState(false)
  const v0 = 20 // m/s (72 km/h)
  const folga = 0.5
  const tParada = v0 / freio
  const dCarro = (v0 * v0) / (2 * freio)
  // Sem cinto o passageiro segue em MRU; o painel está a 0,5 m. Distância relativa = freio·t²/2; bate quando freio·t²/2 = folga
  const tImpacto = Math.sqrt((2 * folga) / freio)
  const vRelativa = freio * tImpacto
  const X = (m: number) => 12 + (m / 110) * 200
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Freada: inércia em ação</p>
      <svg viewBox="0 0 290 80" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Carro freando e passageiro">
        <line x1={8} y1={64} x2={282} y2={64} stroke="var(--color-texto)" strokeOpacity="0.4" />
        <rect x={X(0)} y={34} width={46} height={22} rx={5} fill="var(--color-azul)" fillOpacity="0.5" />
        <rect x={X(dCarro) + 40} y={30} width={8} height={30} fill="var(--color-borda)" />
        <circle cx={X(0) + 18} cy={30} r={6} fill="var(--color-coral)" />
        <text x={X(dCarro) + 42} y={26} fontSize="8" textAnchor="middle" fill="var(--color-suave)">parada</text>
        <text x={8} y={76} fontSize="8" fill="var(--color-suave)">o carro anda {br(dCarro)} m até parar</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Força do freio: ${br(freio)} m/s² de desaceleração`} valor={freio} min={2} max={9} passo={0.5} cor="coral" aoMudar={setFreio} />
        <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={cinto} onChange={(e) => setCinto(e.target.checked)} className="h-5 w-5" /> Passageiro de cinto
        </label>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O carro vinha a 20 m/s (72 km/h) e para em {br(tParada)} s. {cinto
          ? 'De cinto, o passageiro é segurado e desacelera junto com o carro: a força do cinto faz o papel que faltava.'
          : `Sem cinto, nada puxa o passageiro para trás: ele segue a 20 m/s (inércia) e, em ${br(tImpacto, 2)} s, bate no painel a ${br(vRelativa * 3.6, 0)} km/h em relação ao carro.`}
      </p>
    </div>
  )
}
