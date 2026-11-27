import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Médias de vários dados tendem ao formato de sino, mesmo que um dado sozinho seja "plano"
export default function TeoremaCentralDoLimite() {
  const [dados, setDados] = useState(1)
  const [medias, setMedias] = useState<number[]>([])
  const nCaixas = 6 * 4 + 1 // médias em passos de 0,25 de 1 a 6

  const rodar = (m: number) => {
    const novas = Array.from({ length: m }, () => {
      let s = 0
      for (let i = 0; i < dados; i++) s += 1 + Math.floor(Math.random() * 6)
      return s / dados
    })
    setMedias((l) => [...l, ...novas])
  }
  const cont = Array(nCaixas).fill(0)
  medias.forEach((v) => { cont[Math.min(nCaixas - 1, Math.round((v - 1) * 4))]++ })
  const max = Math.max(...cont, 1)
  const w = 270 / nCaixas

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Média de vários dados</p>
      <div className="mt-3"><Deslizante rotulo="Dados em cada rodada" valor={dados} min={1} max={30} aoMudar={(v) => { setDados(v); setMedias([]) }} /></div>
      <svg viewBox="0 0 300 120" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Histograma das médias">
        {cont.map((c, i) => <rect key={i} x={15 + i * w} y={100 - (c / max) * 85} width={Math.max(w - 0.6, 1)} height={(c / max) * 85} fill="var(--color-azul)" />)}
        <line x1={15} y1={100} x2={285} y2={100} stroke="var(--color-suave)" />
        <text x={15} y={113} fontSize={9} fill="var(--color-suave)">1</text>
        <text x={147} y={113} fontSize={9} fill="var(--color-suave)">3,5</text>
        <text x={280} y={113} fontSize={9} fill="var(--color-suave)">6</text>
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => rodar(100)} className={botaoPrimario}>+100 rodadas</button>
        <button type="button" onClick={() => rodar(2000)} className={botaoPrimario}>+2000</button>
        <button type="button" onClick={() => setMedias([])} className={botaoSecundario}>Zerar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {medias.length === 0 ? 'Com 1 dado, as médias saem planas. Aumente os dados e repita.' : <>{medias.length.toLocaleString('pt-BR')} rodadas com {dados} dado{dados > 1 ? 's' : ''}. {dados === 1 ? 'Com um dado só, todos os valores são igualmente prováveis: o gráfico é plano.' : 'Misturar muitos dados faz a média ficar quase sempre perto de 3,5: o sino aparece, e quanto mais dados, mais estreito.'}</>}
      </p>
    </div>
  )
}
