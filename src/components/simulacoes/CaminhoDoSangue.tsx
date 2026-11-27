import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Os seis pontos do circuito, na ordem. "rico" indica sangue rico em oxigênio ao sair daquele ponto.
const pontos = [
  { nome: 'Corpo', texto: 'As células usam o oxigênio e devolvem gás carbônico. O sangue volta pelas veias, pobre em oxigênio.', rico: false },
  { nome: 'Átrio direito', texto: 'Recebe o sangue das veias cavas e o passa ao ventrículo direito.', rico: false },
  { nome: 'Ventrículo direito', texto: 'Bombeia o sangue pobre em oxigênio para os pulmões, pela artéria pulmonar.', rico: false },
  { nome: 'Pulmões', texto: 'Nos alvéolos, o sangue solta gás carbônico e pega oxigênio. A cor muda para vermelho vivo.', rico: true },
  { nome: 'Átrio esquerdo', texto: 'Recebe o sangue rico em oxigênio pelas veias pulmonares.', rico: true },
  { nome: 'Ventrículo esquerdo', texto: 'Tem a parede mais grossa do coração e lança o sangue pela aorta para o corpo todo.', rico: true },
]
const pos = pontos.map((_, k) => {
  const a = Math.PI / 2 + (k * Math.PI) / 3
  return { x: 150 + 105 * Math.cos(a), y: 66 + 46 * Math.sin(a) }
})

export default function CaminhoDoSangue() {
  const [i, setI] = useState(0)
  const botao = 'min-h-[44px] rounded-full border border-borda px-4 text-[15px] font-semibold text-suave'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O circuito do sangue</p>
      <svg viewBox="0 0 300 135" className="mt-3 w-full" role="img" aria-label="Seis pontos do circuito: corpo, átrio direito, ventrículo direito, pulmões, átrio esquerdo e ventrículo esquerdo">
        {pos.map((p, k) => {
          const q = pos[(k + 1) % 6]
          return <line key={k} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={pontos[k].rico ? 'var(--color-coral)' : 'var(--color-azul)'} strokeWidth={3} />
        })}
        {pos.map((p, k) => (
          <g key={pontos[k].nome}>
            <circle cx={p.x} cy={p.y} r={k === i ? 9 : 6} fill={k === i ? 'var(--color-amarelo)' : 'var(--color-superficie)'} stroke="var(--color-texto)" strokeWidth={k === i ? 2 : 1} />
            <text x={p.x} y={p.y + (p.y < 66 ? -13 : 20)} fontSize="9" textAnchor="middle" fill="var(--color-texto)">{pontos[k].nome}</text>
          </g>
        ))}
      </svg>
      <p className="text-sm text-suave">Linha azul: sangue pobre em oxigênio. Linha laranja: sangue rico em oxigênio.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={botao} onClick={() => setI((i + 1) % 6)}>Próximo passo</button>
        <button type="button" className={botao} onClick={() => setI(0)}>Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{i + 1}. {pontos[i].nome}.</strong> {pontos[i].texto}
      </p>
    </div>
  )
}
