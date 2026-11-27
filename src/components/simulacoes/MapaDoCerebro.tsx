import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Vista lateral muito simplificada: a frente fica à esquerda
const regioes = [
  { id: 'frontal', nome: 'Lobo frontal', cor: 'var(--color-azul)', texto: 'Planejar, decidir, controlar impulsos e comandar os movimentos voluntários. Na esquerda, uma região ligada à fala (área de Broca).', forma: <ellipse cx={85} cy={62} rx={52} ry={40} /> },
  { id: 'parietal', nome: 'Lobo parietal', cor: 'var(--color-verde)', texto: 'Recebe o tato, a dor e a noção de onde está cada parte do corpo.', forma: <ellipse cx={160} cy={42} rx={46} ry={30} /> },
  { id: 'occipital', nome: 'Lobo occipital', cor: 'var(--color-coral)', texto: 'Processa a visão. Fica na parte de trás da cabeça.', forma: <ellipse cx={228} cy={70} rx={34} ry={34} /> },
  { id: 'temporal', nome: 'Lobo temporal', cor: 'var(--color-amarelo)', texto: 'Audição, memória e entendimento da linguagem.', forma: <ellipse cx={140} cy={102} rx={50} ry={20} /> },
  { id: 'cerebelo', nome: 'Cerebelo', cor: 'var(--color-azul)', texto: 'Equilíbrio e coordenação: deixa os movimentos suaves e precisos.', forma: <ellipse cx={218} cy={118} rx={30} ry={17} /> },
  { id: 'tronco', nome: 'Tronco encefálico', cor: 'var(--color-coral)', texto: 'Comanda funções automáticas: respiração, batimentos e sono. Liga o cérebro à medula.', forma: <rect x={168} y={110} width={18} height={44} rx={6} /> },
]

export default function MapaDoCerebro() {
  const [sel, setSel] = useState('frontal')
  const r = regioes.find((x) => x.id === sel) ?? regioes[0]
  const botao = 'min-h-[44px] rounded-full border border-borda px-3 text-[14px] font-semibold text-suave'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Mapa do encéfalo (vista lateral)</p>
      <svg viewBox="0 0 280 160" className="mt-3 w-full" role="img" aria-label="Vista lateral do encéfalo com lobos, cerebelo e tronco encefálico">
        {regioes.map((x) => (
          <g key={x.id} fill={x.cor} fillOpacity={x.id === sel ? 0.85 : 0.3} stroke="var(--color-texto)" strokeWidth={x.id === sel ? 2 : 0.5} onClick={() => setSel(x.id)} style={{ cursor: 'pointer' }}>
            {x.forma}
          </g>
        ))}
        <text x={6} y={12} fontSize="10" fill="var(--color-suave)">frente</text>
        <text x={246} y={12} fontSize="10" fill="var(--color-suave)">trás</text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {regioes.map((x) => <button key={x.id} type="button" onClick={() => setSel(x.id)} className={`${botao} ${x.id === sel ? 'bg-fundo text-texto' : ''}`}>{x.nome}</button>)}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]"><strong>{r.nome}.</strong> {r.texto} Na vida real, as regiões trabalham juntas, e este mapa é simplificado.</p>
    </div>
  )
}
