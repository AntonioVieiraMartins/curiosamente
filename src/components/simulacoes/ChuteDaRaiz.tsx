import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Jogo do chute: aperte o chute até x · x chegar perto do número
const alvos = [2, 3, 5, 7, 10, 20, 50]

export default function ChuteDaRaiz() {
  const [alvo, setAlvo] = useState(2)
  const [chute, setChute] = useState(1.5)
  const quadrado = chute * chute
  const diferenca = quadrado - alvo
  const certo = Math.sqrt(alvo)
  const perto = Math.abs(diferenca) < 0.01
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Chute a raiz quadrada</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {alvos.map((a) => (
          <button key={a} type="button" onClick={() => setAlvo(a)} aria-pressed={a === alvo}
            className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold ${a === alvo ? 'border-azul bg-azul/20' : 'border-borda bg-superficie'}`}>√{a}</button>
        ))}
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Seu chute" valor={chute} min={1} max={8} passo={0.01} aoMudar={setChute} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {chute.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} · {chute.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} = <strong>{quadrado.toLocaleString('pt-BR', { maximumFractionDigits: 4 })}</strong>.
        {' '}{perto ? `Acertou! √${alvo} ≈ ${certo.toLocaleString('pt-BR', { maximumFractionDigits: 3 })}.` : diferenca > 0 ? `Passou de ${alvo}: o chute está alto demais.` : `Falta chegar em ${alvo}: o chute está baixo demais.`}
      </p>
    </div>
  )
}
