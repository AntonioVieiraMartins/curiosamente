import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Moléculas pequenas (2 ou 3 carbonos) de cada função orgânica, com o grupo funcional destacado.
// Pontos de ebulição a 1 atm, valores de tabela arredondados.
type Molecula = { funcao: string; antes: string; grupo: string; depois?: string; nome: string; pe: number; uso: string }
const MOLECULAS: Molecula[] = [
  { funcao: 'Hidrocarboneto', antes: 'CH₃–CH₃', grupo: '', nome: 'etano', pe: -89, uso: 'parte do gás natural. Só C e H: sem grupo funcional.' },
  { funcao: 'Álcool', antes: 'CH₃–CH₂–', grupo: 'OH', nome: 'etanol', pe: 78, uso: 'o álcool do carro, das bebidas e do álcool em gel.' },
  { funcao: 'Éter', antes: 'CH₃–', grupo: 'O', depois: '–CH₃', nome: 'metoximetano', pe: -24, uso: 'um gás usado em alguns aerossóis. Mesma fórmula do etanol (C₂H₆O), mas ferve 100 °C abaixo.' },
  { funcao: 'Aldeído', antes: 'CH₃–', grupo: 'CHO', nome: 'etanal', pe: 20, uso: 'um líquido que se forma no fígado ao digerir o álcool e ajuda a causar a ressaca.' },
  { funcao: 'Cetona', antes: 'CH₃–', grupo: 'CO', depois: '–CH₃', nome: 'propanona', pe: 56, uso: 'a acetona do removedor de esmalte.' },
  { funcao: 'Ácido carboxílico', antes: 'CH₃–', grupo: 'COOH', nome: 'ácido etanoico', pe: 118, uso: 'o ácido acético do vinagre.' },
  { funcao: 'Éster', antes: 'CH₃–', grupo: 'COO', depois: '–CH₃', nome: 'etanoato de metila', pe: 57, uso: 'um solvente de colas e esmaltes. Ésteres maiores dão cheiro às frutas.' },
  { funcao: 'Amina', antes: 'CH₃–CH₂–', grupo: 'NH₂', nome: 'etanamina', pe: 17, uso: 'uma substância de cheiro forte, parecido com amônia. Aminas pequenas dão o cheiro de peixe.' },
  { funcao: 'Amida', antes: 'CH₃–', grupo: 'CONH₂', nome: 'etanamida', pe: 221, uso: 'um sólido branco. O grupo amida liga os aminoácidos nas proteínas.' },
  { funcao: 'Haleto orgânico', antes: 'CH₃–CH₂–', grupo: 'Cl', nome: 'cloroetano', pe: 12, uso: 'o spray gelado que anestesia a pele em pancadas no esporte.' },
  { funcao: 'Fenol', antes: 'C₆H₅–', grupo: 'OH', nome: 'fenol (hidroxibenzeno)', pe: 182, uso: 'um sólido com o OH preso direto no anel benzênico. Foi antisséptico, hoje usado para fazer plásticos.' },
]

export default function TrocaOGrupo() {
  const [i, setI] = useState(1)
  const m = MOLECULAS[i]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Troque o grupo funcional</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Funções">
        {MOLECULAS.map((x, k) => (
          <button key={x.funcao} type="button" onClick={() => setI(k)} aria-pressed={i === k} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${i === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.funcao}</button>
        ))}
      </div>
      <p className="mt-4 rounded-2xl bg-fundo p-4 text-center font-serif text-2xl sm:text-3xl">
        {m.antes}<span className="text-coral">{m.grupo}</span>{m.depois}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Nome oficial</p><p className="font-serif text-lg">{m.nome}</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Ferve a</p><p className="font-serif text-lg">{m.pe.toLocaleString('pt-BR')} °C</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{m.funcao}.</strong> {m.grupo ? <>O grupo funcional, em coral, é <strong>{m.grupo}</strong>. </> : null}É {m.uso}
      </p>
    </div>
  )
}
