import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Desnaturação ilustrativa: acima de ~60 °C ou longe do pH ideal, a proteína perde a forma (e a função).
export default function DobrarAProteina() {
  const [temp, setTemp] = useState(37)
  const [ph, setPh] = useState(7)
  const calor = Math.max(0, Math.min(1, (temp - 45) / 25))
  const acidez = Math.max(0, Math.min(1, (Math.abs(ph - 7) - 2) / 3))
  const desfeita = Math.max(calor, acidez)
  const forma = Math.round((1 - desfeita) * 100)
  // a "corrente" de aminoácidos: dobrada (enrolada) ou esticada
  const pontos = Array.from({ length: 16 }, (_, k) => {
    const ang = k * 0.8
    const xd = 100 + Math.cos(ang) * (18 + k * 2)
    const yd = 50 + Math.sin(ang) * (12 + k)
    const xe = 20 + k * 10.5
    const ye = 50 + Math.sin(k * 1.3) * 6
    return { x: xd * (1 - desfeita) + xe * desfeita, y: yd * (1 - desfeita) + ye * desfeita }
  })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A forma da proteína decide o que ela faz</p>
      <svg viewBox="0 0 200 100" className="mx-auto mt-3 h-auto w-full max-w-[320px]" role="img" aria-label={`Proteína com ${forma}% da forma original`}>
        <polyline points={pontos.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="var(--color-texto)" strokeWidth={1.5} />
        {pontos.map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={4} fill={k % 3 === 0 ? 'var(--color-coral)' : k % 3 === 1 ? 'var(--color-azul)' : 'var(--color-verde)'} />)}
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Temperatura (°C)" valor={temp} min={0} max={100} passo={5} aoMudar={setTemp} />
        <Deslizante rotulo="pH" valor={ph} min={1} max={13} aoMudar={setPh} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A proteína mantém <strong>{forma}%</strong> da sua forma original. {desfeita < 0.1 ? 'Dobrada do jeito certo, ela funciona (uma enzima, por exemplo, encaixa a sua molécula-alvo).' : desfeita < 0.9 ? 'Ela começou a se desenrolar: perde parte da função.' : <>Foi <strong>desnaturada</strong>: a corrente de aminoácidos continua lá, mas a forma se desfez, e a função se perdeu. É o que acontece com a clara do ovo na frigideira.</>} Valores ilustrativos; cada proteína tem os seus limites.
      </p>
    </div>
  )
}
