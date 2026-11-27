import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { br } from './formatoFisica'

// Maré modelada por um seno: a que horas o barco com certo calado consegue passar?
const nivel = (t: number) => 2 + 1.5 * Math.sin((2 * Math.PI * (t - 3)) / 12)

export default function MareESenoide() {
  const [calado, setCalado] = useState(2.4)
  const [hora, setHora] = useState(6)
  // trechos do dia em que a maré cobre o calado
  const trechos: [number, number][] = []
  let ini: number | null = null
  for (let t = 0; t <= 24.001; t += 0.05) {
    const ok = nivel(t) >= calado
    if (ok && ini === null) ini = t
    if (!ok && ini !== null) {
      trechos.push([ini, t])
      ini = null
    }
  }
  if (ini !== null) trechos.push([ini, 24])
  const horas = trechos.reduce((s, [a, b]) => s + (b - a), 0)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Maré e calado: quando o barco passa?</p>
      <Grafico aria="Nível da maré ao longo de 24 horas, com as faixas em que o barco passa" xmin={0} xmax={24} ymin={0} ymax={4} passoX={6} passoY={1} curvas={[{ f: nivel }, { f: () => calado, cor: 'var(--color-coral)', tracejado: true, largura: 1.5 }]}>
        {({ X, Y }) => (
          <>
            {trechos.map(([a, b], i) => (
              <rect key={i} x={X(a)} y={Y(4)} width={X(b) - X(a)} height={Y(0) - Y(4)} fill="var(--color-verde)" fillOpacity="0.18" />
            ))}
            <circle cx={X(hora)} cy={Y(nivel(hora))} r={5} fill="var(--color-azul)" />
          </>
        )}
      </Grafico>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Calado do barco (m)" valor={calado} min={1} max={3.4} passo={0.1} aoMudar={setCalado} />
        <Deslizante rotulo="Hora do dia" valor={hora} min={0} max={24} passo={0.5} aoMudar={setHora} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Modelo: nível = 2 + 1,5·sen(2π(t − 3) ÷ 12), em metros. Às {br(hora, 1)} h a maré está em <strong>{br(nivel(hora), 2)} m</strong>.{' '}
        {horas === 0 ? 'Com esse calado o barco não passa em hora nenhuma.' : <>O barco passa nas faixas verdes: <strong>{br(horas, 1)} horas</strong> por dia.</>}
      </p>
    </div>
  )
}
