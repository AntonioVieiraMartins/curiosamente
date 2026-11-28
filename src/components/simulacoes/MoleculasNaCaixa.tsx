import { useEffect, useRef, useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Teoria cinética: moléculas em movimento; a velocidade cresce com a raiz da temperatura (kelvin).
// Contamos as batidas nas paredes por segundo: é isso que a pressão mede.
type P = { x: number; y: number; vx: number; vy: number }
const W = 280
const H = 150
const N = 30

function criar(): P[] {
  return Array.from({ length: N }, (_, i) => {
    const ang = (i * 2.399) % (Math.PI * 2)
    return { x: 20 + ((i * 47) % (W - 40)), y: 20 + ((i * 31) % (H - 40)), vx: Math.cos(ang), vy: Math.sin(ang) }
  })
}

export default function MoleculasNaCaixa() {
  const [temp, setTemp] = useState(300)
  const [rodando, setRodando] = useState(false)
  const [batidas, setBatidas] = useState(0)
  const [quadro, setQuadro] = useState<P[]>(criar)
  const ref = useRef({ parts: criar(), contagem: 0, inicio: 0 })

  useEffect(() => {
    if (!rodando) return
    const estado = ref.current
    estado.contagem = 0
    estado.inicio = performance.now()
    let id = 0
    const vel = 1.6 * Math.sqrt(temp / 300)
    const passo = () => {
      for (const p of estado.parts) {
        p.x += p.vx * vel
        p.y += p.vy * vel
        if (p.x < 4 || p.x > W - 4) { p.vx *= -1; estado.contagem++ }
        if (p.y < 4 || p.y > H - 4) { p.vy *= -1; estado.contagem++ }
        p.x = Math.min(W - 4, Math.max(4, p.x))
        p.y = Math.min(H - 4, Math.max(4, p.y))
      }
      const seg = (performance.now() - estado.inicio) / 1000
      if (seg > 0.5) setBatidas(Math.round(estado.contagem / seg))
      setQuadro(estado.parts.map((p) => ({ ...p })))
      id = requestAnimationFrame(passo)
    }
    id = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(id)
  }, [rodando, temp])

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Moléculas de gás numa caixa</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-auto w-full rounded-xl bg-fundo" role="img" aria-label="Moléculas de gás se movendo e batendo nas paredes">
        <rect x={1} y={1} width={W - 2} height={H - 2} rx={8} fill="none" stroke="var(--color-borda)" strokeWidth={2} />
        {quadro.map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={4} fill={temp > 400 ? 'var(--color-coral)' : temp < 200 ? 'var(--color-azul)' : 'var(--color-amarelo-escuro)'} />)}
      </svg>
      <Deslizante rotulo="Temperatura (K)" valor={temp} min={100} max={600} passo={50} aoMudar={setTemp} />
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={botaoPrimario} onClick={() => setRodando((r) => !r)}>{rodando ? 'Pausar' : 'Soltar as moléculas'}</button>
        <button type="button" className={botaoSecundario} onClick={() => { ref.current.parts = criar(); setQuadro(criar()); setBatidas(0) }}>Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {rodando ? <>Batidas nas paredes: cerca de <strong>{batidas} por segundo</strong>. </> : ''}
        Cada batida empurra a parede um pouquinho; somadas, elas são a <strong>pressão</strong>. Aumente a temperatura: as moléculas correm mais, batem mais vezes e com mais força, e a pressão sobe. A {temp} K, a velocidade é {Math.sqrt(temp / 300).toFixed(2).replace('.', ',')} vez a de 300 K (ela cresce com a raiz da temperatura).
      </p>
    </div>
  )
}
