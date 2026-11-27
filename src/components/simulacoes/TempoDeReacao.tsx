import { useEffect, useRef, useState } from 'react'
import { cartao } from '../ui/estilos'

type Fase = 'parado' | 'espera' | 'agora' | 'cedo'

// Teste de tempo de reação: clique quando a caixa ficar verde. Pessoas jovens costumam marcar entre 200 e 300 ms.
export default function TempoDeReacao() {
  const [fase, setFase] = useState<Fase>('parado')
  const [tempos, setTempos] = useState<number[]>([])
  const inicio = useRef(0)
  const espera = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(espera.current), [])

  const clica = () => {
    if (fase === 'parado' || fase === 'cedo') {
      setFase('espera')
      espera.current = setTimeout(() => {
        inicio.current = performance.now()
        setFase('agora')
      }, 1500 + Math.random() * 2500)
    } else if (fase === 'espera') {
      clearTimeout(espera.current)
      setFase('cedo')
    } else {
      const t = Math.round(performance.now() - inicio.current)
      setTempos((x) => [...x.slice(-4), t])
      setFase('parado')
    }
  }
  const media = tempos.length ? Math.round(tempos.reduce((a, b) => a + b, 0) / tempos.length) : 0
  const texto = { parado: 'Toque para começar', espera: 'Espere ficar verde...', agora: 'AGORA! Toque!', cedo: 'Cedo demais! Toque para tentar de novo' }[fase]
  const cor = fase === 'agora' ? 'var(--color-verde)' : fase === 'espera' ? 'var(--color-amarelo)' : fase === 'cedo' ? 'var(--color-coral)' : 'var(--color-fundo)'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto tempo o seu sistema nervoso leva para reagir?</p>
      <button type="button" onClick={clica} className="mt-3 flex min-h-[120px] w-full items-center justify-center rounded-2xl border border-borda text-lg font-semibold" style={{ background: cor }}>
        {texto}
      </button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {tempos.length === 0 ? 'Faça o teste algumas vezes. O resultado varia a cada tentativa.' : <>Suas últimas tentativas: <strong>{tempos.join(' ms, ')} ms</strong>. Média: <strong>{media} ms</strong>. A tela e o aparelho também somam um pequeno atraso, então o valor é aproximado.</>}
      </p>
    </div>
  )
}
