import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Músculos antagônicos: o bíceps dobra o cotovelo, o tríceps estica. Músculo só puxa, nunca empurra.
export default function BicepsETriceps() {
  const [angulo, setAngulo] = useState(150)
  const [anterior, setAnterior] = useState(150)
  const dobrando = angulo < anterior
  const esticando = angulo > anterior
  const rad = (angulo * Math.PI) / 180
  const cx = 110
  const cy = 70
  const mao = { x: cx + 60 * Math.cos(Math.PI - rad), y: cy - 60 * Math.sin(Math.PI - rad) }
  const mudar = (v: number) => { setAnterior(angulo); setAngulo(v) }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem puxa quando o braço dobra e quando estica?</p>
      <svg viewBox="0 0 300 130" className="mt-3 h-auto w-full" role="img" aria-label={`Braço com o cotovelo a ${angulo} graus`}>
        <line x1={20} y1={cy} x2={cx} y2={cy} stroke="color-mix(in srgb, var(--color-amarelo-escuro) 60%, white)" strokeWidth={10} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={mao.x} y2={mao.y} stroke="color-mix(in srgb, var(--color-amarelo-escuro) 60%, white)" strokeWidth={10} strokeLinecap="round" />
        <path d={`M30 ${cy - 8} Q ${70} ${cy - (dobrando || angulo < 90 ? 34 : 18)} ${cx - 6} ${cy - 8}`} fill="none" stroke={dobrando ? 'var(--color-coral)' : 'color-mix(in srgb, var(--color-coral) 35%, white)'} strokeWidth={dobrando ? 9 : 6} strokeLinecap="round" />
        <path d={`M30 ${cy + 8} Q ${70} ${cy + (esticando ? 26 : 16)} ${cx + 6} ${cy + 10}`} fill="none" stroke={esticando ? 'var(--color-azul)' : 'color-mix(in srgb, var(--color-azul) 35%, white)'} strokeWidth={esticando ? 9 : 6} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={6} fill="var(--color-fundo)" stroke="var(--color-texto)" />
        <text x={60} y={20} fontSize={11} fill="var(--color-coral)">bíceps</text>
        <text x={60} y={124} fontSize={11} fill="var(--color-azul)">tríceps</text>
      </svg>
      <label className="block text-sm font-semibold">
        Ângulo do cotovelo: {angulo}°
        <input type="range" min={40} max={170} step={10} value={angulo} onChange={(e) => mudar(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-azul)]" />
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {dobrando ? <>Dobrando: o <strong>bíceps contrai</strong> (fica curto e grosso) e puxa o antebraço para cima; o tríceps relaxa e é esticado.</>
          : esticando ? <>Esticando: o <strong>tríceps contrai</strong> e puxa o antebraço para baixo; o bíceps relaxa.</>
          : 'Arraste para dobrar ou esticar o braço.'}{' '}
        Um músculo só consegue puxar, nunca empurrar. Por isso eles trabalham em pares opostos, os antagônicos.
      </p>
    </div>
  )
}
