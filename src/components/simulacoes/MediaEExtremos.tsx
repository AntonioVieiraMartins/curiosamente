import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// A média é puxada por valores extremos; a mediana quase não se mexe
const BASE = [1800, 2000, 2200, 2500]
const fmt = (n: number) => 'R$ ' + Math.round(n).toLocaleString('pt-BR')

export default function MediaEExtremos() {
  const [chefe, setChefe] = useState(3000)
  const dados = [...BASE, chefe].sort((a, b) => a - b)
  const media = dados.reduce((a, b) => a + b, 0) / dados.length
  const mediana = dados[2]
  const maximo = 60000
  const x = (v: number) => 20 + (v / maximo) * 260

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Salários de uma pequena empresa</p>
      <div className="mt-3"><Deslizante rotulo="Salário do chefe (R$)" valor={chefe} min={2500} max={60000} passo={500} aoMudar={setChefe} /></div>
      <svg viewBox="0 0 300 80" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Salários numa reta, com média e mediana marcadas">
        <line x1={20} y1={50} x2={280} y2={50} stroke="var(--color-borda)" strokeWidth={2} />
        {dados.map((d, i) => <circle key={i} cx={x(d)} cy={50} r={5} fill="var(--color-suave)" />)}
        <line x1={x(media)} y1={20} x2={x(media)} y2={60} stroke="var(--color-coral)" strokeWidth={2.5} />
        <text x={Math.min(x(media) + 4, 215)} y={16} fontSize={9} fill="var(--color-coral)">média</text>
        <line x1={x(mediana)} y1={38} x2={x(mediana)} y2={70} stroke="var(--color-azul)" strokeWidth={2.5} />
        <text x={Math.max(x(mediana) - 30, 2)} y={78} fontSize={9} fill="var(--color-azul)">mediana</text>
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Salários: {dados.map(fmt).join(', ')}.<br />
        Média: <strong>{fmt(media)}</strong>. Mediana: <strong>{fmt(mediana)}</strong>.{' '}
        {media > mediana * 1.3 ? 'Com um valor muito alto, a média engana: quase ninguém ganha isso.' : 'Sem extremos, as duas ficam parecidas.'}
      </p>
    </div>
  )
}
