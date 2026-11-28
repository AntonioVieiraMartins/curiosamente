import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Chance de tirar uma cor: quanto mais bolinhas daquela cor no saco, mais vezes ela sai
export default function ChanceNoSaco() {
  const [azuis, setAzuis] = useState(3)
  const [vermelhas, setVermelhas] = useState(1)
  const [tiradas, setTiradas] = useState<string[]>([])
  const total = azuis + vermelhas

  const tirar = (k: number) => {
    const novas = Array.from({ length: k }, () => (Math.random() * total < azuis ? 'azul' : 'vermelha'))
    setTiradas((t) => [...t, ...novas])
  }
  const mudar = (a: number, v: number) => { setAzuis(a); setVermelhas(v); setTiradas([]) }
  const nAzul = tiradas.filter((c) => c === 'azul').length
  const nVerm = tiradas.length - nAzul
  const ultimas = tiradas.slice(-20)
  const frase = azuis === 0 ? 'Tirar azul é impossível.' : vermelhas === 0 ? 'Tirar azul é certo.' : azuis > vermelhas ? 'Azul é mais provável.' : azuis < vermelhas ? 'Vermelha é mais provável.' : 'As duas cores têm a mesma chance.'

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Tirando bolinhas de um saco, sem olhar</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Bolinhas azuis" valor={azuis} min={0} max={6} aoMudar={(v) => mudar(v, vermelhas)} />
        <Deslizante rotulo="Bolinhas vermelhas" valor={vermelhas} min={0} max={6} aoMudar={(v) => mudar(azuis, v)} />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5 rounded-2xl bg-fundo p-3" aria-label={`No saco: ${azuis} azuis e ${vermelhas} vermelhas`}>
        {Array.from({ length: azuis }, (_, i) => <span key={`a${i}`} className="h-7 w-7 rounded-full bg-azul" />)}
        {Array.from({ length: vermelhas }, (_, i) => <span key={`v${i}`} className="h-7 w-7 rounded-full bg-coral" />)}
        {total === 0 && <span className="text-sm text-suave">O saco está vazio.</span>}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={total === 0} onClick={() => tirar(1)} className={botaoPrimario}>Tirar 1</button>
        <button type="button" disabled={total === 0} onClick={() => tirar(20)} className={botaoPrimario}>Tirar 20</button>
        <button type="button" onClick={() => setTiradas([])} className={botaoSecundario}>Zerar</button>
      </div>
      {ultimas.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1" aria-hidden>
          {ultimas.map((c, i) => <span key={i} className={`h-4 w-4 rounded-full ${c === 'azul' ? 'bg-azul' : 'bg-coral'}`} />)}
        </div>
      )}
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {frase} {tiradas.length > 0 && <>Você tirou {tiradas.length} vezes (devolvendo a bolinha ao saco): <strong>{nAzul} azuis</strong> e <strong>{nVerm} vermelhas</strong>.</>}
      </p>
    </div>
  )
}
