import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// LLA não é caso de congruência: com o lado oposto ao ângulo, podem existir 0, 1 ou 2 triângulos
export default function CasoAmbiguo() {
  const [a, setA] = useState(5)
  const grau = 35
  const b = 7
  const rad = (grau * Math.PI) / 180
  const k = 22
  const A = { x: 20, y: 130 }
  const C = { x: A.x + b * k * Math.cos(rad), y: A.y - b * k * Math.sin(rad) }
  const h = b * Math.sin(rad)
  // pontos B sobre a semirreta de A onde a distância a C vale a
  const bq = b * Math.cos(rad)
  const delta = a * a - h * h
  const pontos: number[] = []
  if (delta >= 0) {
    const s = Math.sqrt(delta)
    ;[bq - s, bq + s].forEach((t) => t > 0.01 && pontos.push(t))
  }
  const quantos = pontos.length
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Lado, lado, ângulo: o caso que falha</p>
      <svg viewBox="0 0 320 150" className="mt-3 w-full" role="img" aria-label="Semirreta com o ângulo de 35 graus e a circunferência do lado a">
        <line x1={A.x} y1={A.y} x2={A.x + 290} y2={A.y} stroke="var(--color-suave)" strokeWidth={1.5} />
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="var(--color-texto)" strokeWidth={2} />
        <circle cx={C.x} cy={C.y} r={a * k} fill="var(--color-amarelo)" opacity="0.2" stroke="var(--color-amarelo)" />
        {pontos.map((t, i) => (
          <g key={i}>
            <line x1={C.x} y1={C.y} x2={A.x + t * k} y2={A.y} stroke="var(--color-coral)" strokeWidth={2.5} />
            <circle cx={A.x + t * k} cy={A.y} r={5} fill="var(--color-coral)" />
          </g>
        ))}
        <circle cx={A.x} cy={A.y} r={4} fill="var(--color-azul)" />
        <circle cx={C.x} cy={C.y} r={4} fill="var(--color-verde)" />
      </svg>
      <Deslizante rotulo="Lado a (oposto ao ângulo)" valor={a} min={2} max={10} passo={0.5} aoMudar={setA} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Dados: ângulo de {grau}°, lado b = {b} e lado a = {String(a).replace('.', ',')}. Triângulos possíveis: <strong>{quantos}</strong>.
        {quantos === 2 ? ' Dois triângulos diferentes com os mesmos dados: LLA não garante congruência.' : quantos === 0 ? ' O lado a é curto demais para alcançar a semirreta.' : ' Aqui só um cabe, mas isso depende do valor de a.'}
      </p>
    </div>
  )
}
