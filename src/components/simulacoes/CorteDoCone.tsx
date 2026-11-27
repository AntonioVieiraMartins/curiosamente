import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { caminhoConica, pontosConica } from './geo/conicas'
import { br } from './formatoFisica'

// Cone duplo visto de lado, cortado por um plano (a reta). O tipo da curva depende da inclinação do corte.
const ALFA = 30 // meio-ângulo do cone, em graus
const rad = (g: number) => (g * Math.PI) / 180

export default function CorteDoCone() {
  const [theta, setTheta] = useState(60) // ângulo entre o plano e o eixo do cone
  const e = Math.cos(rad(theta)) / Math.cos(rad(ALFA))
  const nome = theta === 90 ? 'círculo' : theta > ALFA ? 'elipse' : theta === ALFA ? 'parábola' : 'hipérbole'
  const ap = { x: 90, y: 100 }
  const L = 90
  const t = Math.tan(rad(ALFA))
  // plano passa por um ponto abaixo do vértice, com ângulo theta em relação ao eixo vertical
  const p0 = { x: ap.x, y: ap.y + 42 }
  const dx = Math.sin(rad(theta)) * 60
  const dy = Math.cos(rad(theta)) * 60
  const forma = e < 1 ? pontosConica(e, 42 * (1 - e * e)) : pontosConica(e, 18, 90)
  const cxm = e < 1 ? 235 + 42 * e : 205

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Cortando um cone</p>
      <svg viewBox="0 0 300 200" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Corte de um cone formando ${nome}`}>
        <line x1={ap.x} y1={10} x2={ap.x} y2={190} stroke="var(--color-suave)" strokeDasharray="3 3" />
        <line x1={ap.x - L * t} y1={ap.y - L} x2={ap.x + L * t} y2={ap.y + L} stroke="var(--color-azul)" strokeWidth="2" />
        <line x1={ap.x + L * t} y1={ap.y - L} x2={ap.x - L * t} y2={ap.y + L} stroke="var(--color-azul)" strokeWidth="2" />
        <line x1={p0.x - dx} y1={p0.y + dy} x2={p0.x + dx} y2={p0.y - dy} stroke="var(--color-coral)" strokeWidth="3" />
        <circle cx={ap.x} cy={ap.y} r={2.5} fill="var(--color-texto)" />
        <rect x={155} y={5} width={140} height={190} rx={10} fill="none" stroke="var(--color-borda)" />
        <clipPath id="recorteCorte"><rect x={157} y={7} width={136} height={186} /></clipPath>
        <g clipPath="url(#recorteCorte)">
          <path d={caminhoConica(forma, cxm, 100)} fill="var(--color-coral)" fillOpacity="0.12" stroke="var(--color-coral)" strokeWidth="2.5" />
        </g>
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Ângulo do corte com o eixo do cone (graus)" valor={theta} min={5} max={90} passo={5} aoMudar={setTheta} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Esse corte gera uma <strong>{nome}</strong> (excentricidade e = cos {theta}° ÷ cos {ALFA}° ≈ {br(e, 2)}). O cone tem meio-ângulo de {ALFA}°: acima de {ALFA}° o plano corta uma só folha (elipse); em {ALFA}°, ele fica paralelo à lateral (parábola); abaixo, corta as duas folhas (hipérbole).
      </p>
    </div>
  )
}
