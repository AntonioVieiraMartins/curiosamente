import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Programe o robô: uma lista de comandos (um algoritmo) leva da partida até a chegada
type Cmd = 'F' | 'E' | 'D'
const L = 5
const PAREDES = new Set(['2,0', '2,1'])
const INICIO = { x: 0, y: 0, dir: 1 } // dir: 0 cima, 1 direita, 2 baixo, 3 esquerda
const FIM = { x: 4, y: 2 }
const DX = [0, 1, 0, -1]
const DY = [-1, 0, 1, 0]
const NOME: Record<Cmd, string> = { F: 'Frente', E: 'Esquerda', D: 'Direita' }

function executar(prog: Cmd[], ate: number) {
  let { x, y, dir } = INICIO
  const trilha = [{ x, y }]
  let bateu = false
  for (const c of prog.slice(0, ate)) {
    if (c === 'E') dir = (dir + 3) % 4
    else if (c === 'D') dir = (dir + 1) % 4
    else {
      const nx = x + DX[dir]
      const ny = y + DY[dir]
      if (nx < 0 || ny < 0 || nx >= L || ny >= L || PAREDES.has(`${nx},${ny}`)) bateu = true
      else { x = nx; y = ny; trilha.push({ x, y }) }
    }
  }
  return { x, y, dir, trilha, bateu }
}

export default function RoboNoLabirinto() {
  const [prog, setProg] = useState<Cmd[]>([])
  const [passo, setPasso] = useState(0)
  const ate = Math.min(passo, prog.length)
  const r = executar(prog, ate)
  const chegou = r.x === FIM.x && r.y === FIM.y
  const C = 40
  const add = (c: Cmd) => { setProg((p) => [...p, c]); setPasso(prog.length + 1) }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Programe o robô até a bandeira</p>
      <svg viewBox={`0 0 ${L * C} ${L * C}`} className="mx-auto mt-3 w-full max-w-xs rounded-2xl bg-fundo" role="img" aria-label="Labirinto 5 por 5 com robô">
        {Array.from({ length: L * L }, (_, i) => {
          const gx = i % L
          const gy = Math.floor(i / L)
          return <rect key={i} x={gx * C} y={gy * C} width={C} height={C} fill={PAREDES.has(`${gx},${gy}`) ? 'var(--color-suave)' : 'none'} stroke="var(--color-borda)" />
        })}
        <polyline points={r.trilha.map((t) => `${t.x * C + C / 2},${t.y * C + C / 2}`).join(' ')} fill="none" stroke="var(--color-azul)" strokeWidth={3} opacity={0.5} />
        <text x={FIM.x * C + C / 2} y={FIM.y * C + C / 2 + 7} textAnchor="middle" fontSize={20}>⚑</text>
        <g transform={`translate(${r.x * C + C / 2} ${r.y * C + C / 2}) rotate(${r.dir * 90})`}>
          <polygon points="0,-14 11,10 -11,10" fill="var(--color-coral)" />
        </g>
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        {(['F', 'E', 'D'] as Cmd[]).map((c) => <button key={c} type="button" onClick={() => add(c)} className={botaoPrimario}>{NOME[c]}</button>)}
        <button type="button" onClick={() => { setProg((p) => p.slice(0, -1)); setPasso((s) => Math.max(0, s - 1)) }} className={botaoSecundario}>Desfazer</button>
        <button type="button" onClick={() => { setProg([]); setPasso(0) }} className={botaoSecundario}>Limpar</button>
      </div>
      <p className="mt-3 rounded-xl bg-fundo p-3 text-sm">Programa ({prog.length} comandos): {prog.length ? prog.map((c) => NOME[c]).join(' → ') : 'vazio'}</p>
      {prog.length > 0 && <div className="mt-3"><Deslizante rotulo="Executar até o passo" valor={ate} min={0} max={prog.length} aoMudar={setPasso} /></div>}
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {chegou ? <strong>O robô chegou à bandeira com {prog.length} comandos!</strong> : r.bateu ? 'O robô bateu numa parede ou na borda e ficou parado nesse comando. Um algoritmo precisa ser testado e corrigido (depurar).' : 'Use Frente, Esquerda e Direita. O robô começa no canto superior esquerdo, virado para a direita. Dica: dá para chegar com 8 comandos.'}
      </p>
    </div>
  )
}
