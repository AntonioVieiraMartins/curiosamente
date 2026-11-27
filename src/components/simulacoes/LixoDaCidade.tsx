import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Cidade inventada de 100.000 habitantes, cada um gerando 1 kg de lixo por dia (ordem de grandeza do Brasil)
export default function LixoDaCidade() {
  const [recicla, setRecicla] = useState(10)
  const [composta, setComposta] = useState(5)
  const habitantes = 100000
  const totalAno = (habitantes * 1 * 365) / 1000
  const aterro = totalAno * (1 - (recicla + composta) / 100)
  const evitado = totalAno - aterro
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O lixo de uma cidade de 100 mil pessoas (por ano)</p>
      <div className="mt-3 flex h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`Aterro: ${Math.round(aterro)} toneladas`}>
        <div style={{ width: `${recicla}%`, background: 'var(--color-verde)' }} />
        <div style={{ width: `${composta}%`, background: 'var(--color-amarelo)' }} />
        <div style={{ width: `${100 - recicla - composta}%`, background: 'var(--color-borda)' }} />
      </div>
      <p className="mt-1 text-sm text-suave">Verde: reciclado. Amarelo: compostado. Cinza: vai para o aterro.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="% reciclado" valor={recicla} min={0} max={60} passo={5} aoMudar={setRecicla} />
        <Deslizante rotulo="% compostado (orgânicos)" valor={composta} min={0} max={30} passo={5} aoMudar={setComposta} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A cidade gera {totalAno.toLocaleString('pt-BR')} toneladas por ano. Vão para o aterro <strong>{Math.round(aterro).toLocaleString('pt-BR')}</strong> toneladas, e {Math.round(evitado).toLocaleString('pt-BR')} toneladas são evitadas. Menos lixo no aterro significa mais vida útil dele e menos metano.
      </p>
    </div>
  )
}
