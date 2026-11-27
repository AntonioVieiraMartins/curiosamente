import { useState } from 'react'
import { cartao } from '../ui/estilos'

type Tipo = 'O' | 'A' | 'B' | 'AB'
const tipos: Tipo[] = ['O', 'A', 'B', 'AB']
// Antígenos nas hemácias de cada tipo; os anticorpos do plasma são contra os antígenos que a pessoa não tem
const antigenos: Record<Tipo, string[]> = { O: [], A: ['A'], B: ['B'], AB: ['A', 'B'] }

export default function TiposSanguineos() {
  const [doador, setDoador] = useState<Tipo>('O')
  const [receptor, setReceptor] = useState<Tipo>('A')
  const anticorpos = ['A', 'B'].filter((a) => !antigenos[receptor].includes(a))
  const atacados = antigenos[doador].filter((a) => anticorpos.includes(a))
  const botao = 'min-h-[44px] min-w-[52px] rounded-full border border-borda px-4 text-[15px] font-semibold text-suave'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem pode doar sangue para quem? (sistema ABO)</p>
      <p className="mt-3 text-sm font-semibold">Doador</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {tipos.map((t) => <button key={t} type="button" onClick={() => setDoador(t)} className={`${botao} ${t === doador ? 'bg-fundo text-texto' : ''}`}>{t}</button>)}
      </div>
      <p className="mt-3 text-sm font-semibold">Receptor</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {tipos.map((t) => <button key={t} type="button" onClick={() => setReceptor(t)} className={`${botao} ${t === receptor ? 'bg-fundo text-texto' : ''}`}>{t}</button>)}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        As hemácias do doador {doador} têm {antigenos[doador].length ? `o antígeno ${antigenos[doador].join(' e ')}` : 'nenhum antígeno A ou B'}. O plasma do receptor {receptor} tem {anticorpos.length ? `anticorpos contra ${anticorpos.join(' e ')}` : 'nenhum anticorpo contra A ou B'}.{' '}
        {atacados.length === 0 ? <strong>Compatível: nada para o sistema de defesa atacar.</strong> : <strong>Incompatível: os anticorpos atacariam o antígeno {atacados.join(' e ')} e as hemácias se grudariam.</strong>} Na prática, também se confere o fator Rh e se faz um teste antes da transfusão.
      </p>
    </div>
  )
}
