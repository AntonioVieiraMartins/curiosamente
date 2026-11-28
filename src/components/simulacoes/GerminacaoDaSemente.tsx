import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Experimento do feijão no algodão (ilustrativo): precisa de água, ar (oxigênio) e temperatura adequada.
// A luz não é necessária para o feijão germinar, mas é para a plantinha crescer depois.
export default function GerminacaoDaSemente() {
  const [agua, setAgua] = useState(true)
  const [ar, setAr] = useState(true)
  const [luz, setLuz] = useState(true)
  const [temp, setTemp] = useState(25)
  const tempBoa = temp >= 15 && temp <= 35
  const germina = agua && ar && tempBoa
  const cresceBem = germina && luz
  const falta = [!agua && 'água', !ar && 'ar (o oxigênio para a respiração da semente)', !tempBoa && 'temperatura adequada'].filter(Boolean)
  const caixa = (nome: string, v: boolean, set: (b: boolean) => void) => (
    <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
      <input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} className="h-5 w-5 accent-[var(--color-verde)]" />
      {nome}
    </label>
  )
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O feijão no algodão: do que a semente precisa?</p>
      <svg viewBox="0 0 300 110" className="mt-3 h-auto w-full" role="img" aria-label={germina ? 'Semente germinada' : 'Semente sem germinar'}>
        <rect x={90} y={70} width={120} height={30} rx={6} fill={agua ? 'var(--color-azul-claro)' : 'var(--color-fundo)'} stroke="var(--color-borda)" />
        <ellipse cx={150} cy={70} rx={16} ry={10} fill="color-mix(in srgb, var(--color-amarelo-escuro) 40%, white)" stroke="var(--color-amarelo-escuro)" />
        {germina && <path d="M150 78 q 4 12 -2 22" fill="none" stroke="var(--color-texto)" strokeWidth={2} />}
        {germina && <path d={cresceBem ? 'M150 62 q -4 -24 4 -48' : 'M150 62 q -3 -14 2 -26'} fill="none" stroke={cresceBem ? 'var(--color-verde)' : 'color-mix(in srgb, var(--color-amarelo-escuro) 60%, white)'} strokeWidth={4} />}
        {cresceBem && <ellipse cx={162} cy={16} rx={10} ry={5} fill="var(--color-verde)" />}
        {!ar && <rect x={80} y={4} width={140} height={100} rx={8} fill="none" stroke="var(--color-coral)" strokeDasharray="4 3" />}
      </svg>
      <div className="mt-2 grid gap-1 sm:grid-cols-3">
        {caixa('Algodão molhado', agua, setAgua)}
        {caixa('Pote aberto (com ar)', ar, setAr)}
        {caixa('Perto da janela (luz)', luz, setLuz)}
      </div>
      <Deslizante rotulo="Temperatura (°C)" valor={temp} min={0} max={45} passo={5} aoMudar={setTemp} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {!germina
          ? <>Depois de uma semana, nada. Faltou {falta.join(' e ')}.</>
          : cresceBem
            ? 'A semente absorveu água, inchou, a raiz saiu primeiro e depois o caule. Com luz, a plantinha fica verde e começa a fazer fotossíntese.'
            : <>A semente <strong>germinou mesmo no escuro</strong>: ela usa a reserva de comida que guarda dentro de si. Mas o caule cresce comprido, fino e amarelado, procurando luz. Sem luz, quando a reserva acabar, a planta morre.</>}{' '}
        Resultado típico do feijão; outras sementes têm exigências diferentes.
      </p>
    </div>
  )
}
