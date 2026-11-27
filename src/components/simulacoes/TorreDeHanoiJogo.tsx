import { useState } from 'react'
import { cartao, botaoSecundario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Torre de Hanói: mova todos os discos para o último pino, nunca pondo um disco maior sobre um menor. Mínimo: 2ⁿ − 1 movimentos.
const inicial = (n: number) => [Array.from({ length: n }, (_, i) => n - i), [] as number[], [] as number[]]

export default function TorreDeHanoiJogo() {
  const [n, setN] = useState(3)
  const [pinos, setPinos] = useState<number[][]>(inicial(3))
  const [sel, setSel] = useState<number | null>(null)
  const [movs, setMovs] = useState(0)
  const [aviso, setAviso] = useState('')
  const ganhou = pinos[2].length === n

  const clicar = (i: number) => {
    if (ganhou) return
    if (sel === null) {
      if (pinos[i].length === 0) { setAviso('Esse pino está vazio.'); return }
      setSel(i); setAviso('')
      return
    }
    if (sel === i) { setSel(null); return }
    const disco = pinos[sel][pinos[sel].length - 1]
    const topo = pinos[i][pinos[i].length - 1]
    if (topo !== undefined && topo < disco) { setAviso('Não pode pôr um disco maior sobre um menor.'); setSel(null); return }
    setPinos((p) => p.map((l, k) => (k === sel ? l.slice(0, -1) : k === i ? [...l, disco] : l)))
    setMovs((m) => m + 1)
    setSel(null)
    setAviso('')
  }
  const reiniciar = (k: number) => { setN(k); setPinos(inicial(k)); setSel(null); setMovs(0); setAviso('') }
  const minimo = 2 ** n - 1

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Torre de Hanói</p>
      <div className="mt-3"><Deslizante rotulo="Discos" valor={n} min={2} max={6} aoMudar={reiniciar} /></div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {pinos.map((p, i) => (
          <button key={i} type="button" onClick={() => clicar(i)} aria-label={`Pino ${i + 1}, ${p.length} discos${sel === i ? ', selecionado' : ''}`} className={`flex min-h-44 flex-col-reverse items-center gap-1 rounded-2xl border-2 p-2 ${sel === i ? 'border-azul bg-azul-claro' : 'border-borda bg-fundo'}`}>
            {p.map((d) => <span key={d} className="h-5 rounded-full bg-coral" style={{ width: `${25 + d * 12}%`, opacity: 0.55 + d * 0.07 }} />)}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button type="button" onClick={() => reiniciar(n)} className={botaoSecundario}>Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Movimentos: <strong>{movs}</strong>. Mínimo possível com {n} discos: 2<sup>{n}</sup> − 1 = <strong>{minimo}</strong>. {aviso} {ganhou ? (movs === minimo ? 'Perfeito: você fez no mínimo!' : 'Terminou! Dá para fazer com menos movimentos?') : 'Toque num pino para pegar o disco de cima e toque em outro para soltá-lo. Meta: levar tudo ao pino da direita.'}
      </p>
    </div>
  )
}
