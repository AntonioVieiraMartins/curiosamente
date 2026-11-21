import { useMemo, useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo de Lotka e Volterra, resolvido passo a passo no computador (Runge-Kutta)
export default function PredadorEPresa() {
  const [presas0, setPresas0] = useState(20)
  const [predadores0, setPredadores0] = useState(5)
  const tempo = 60

  const serie = useMemo(() => {
    const a = 1.0, b = 0.1, c = 1.5, d = 0.075
    const f = (p: number, q: number): [number, number] => [a * p - b * p * q, d * p * q - c * q]
    let p = presas0, q = predadores0
    const h = 0.02
    const pts: { p: number; q: number }[] = []
    for (let i = 0; i <= tempo / h; i++) {
      if (i % 25 === 0) pts.push({ p, q })
      const [k1p, k1q] = f(p, q)
      const [k2p, k2q] = f(p + (h / 2) * k1p, q + (h / 2) * k1q)
      const [k3p, k3q] = f(p + (h / 2) * k2p, q + (h / 2) * k2q)
      const [k4p, k4q] = f(p + h * k3p, q + h * k3q)
      p += (h / 6) * (k1p + 2 * k2p + 2 * k3p + k4p)
      q += (h / 6) * (k1q + 2 * k2q + 2 * k3q + k4q)
    }
    return pts
  }, [presas0, predadores0])

  const maximo = Math.max(...serie.map((s) => Math.max(s.p, s.q)))
  const x = (i: number) => 30 + (i / (serie.length - 1)) * 350
  const y = (v: number) => 170 - (v / maximo) * 150
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Presas e predadores ao longo do tempo (modelo)</p>
      <svg viewBox="0 0 400 190" className="mt-3 w-full" role="img" aria-label="Ondas de presas e predadores, uma atrás da outra">
        <line x1="30" y1="170" x2="385" y2="170" stroke="var(--color-borda)" />
        <line x1="30" y1="15" x2="30" y2="170" stroke="var(--color-borda)" />
        <polyline fill="none" stroke="var(--color-verde)" strokeWidth="3" points={serie.map((s, i) => `${x(i)},${y(s.p)}`).join(' ')} />
        <polyline fill="none" stroke="var(--color-coral)" strokeWidth="3" points={serie.map((s, i) => `${x(i)},${y(s.q)}`).join(' ')} />
        <text x="34" y="186" fontSize="11" fill="var(--color-suave)">tempo</text>
      </svg>
      <p className="text-sm text-suave"><span className="font-semibold text-verde">Verde</span>: presas (coelhos). <span className="font-semibold text-coral">Coral</span>: predadores (raposas).</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Presas no começo" valor={presas0} min={5} max={60} passo={5} aoMudar={setPresas0} />
        <Deslizante rotulo="Predadores no começo" valor={predadores0} min={2} max={30} passo={1} aoMudar={setPredadores0} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Quando há muitas presas, os predadores se multiplicam. Com mais predadores, as presas despencam, e depois os predadores passam fome e diminuem. A onda dos predadores vem sempre um pouco depois da onda das presas. O equilíbrio do modelo está em 20 presas e 10 predadores.
      </p>
    </div>
  )
}
