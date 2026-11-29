import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// AgCl ⇌ Ag⁺ + Cl⁻, Kps = 1,8 × 10⁻¹⁰ a 25 °C. Q = [Ag⁺][Cl⁻].
// Q > Kps: precipita; Q = Kps: solução saturada; Q < Kps: tudo dissolvido.
const KPS = 1.8e-10

function potencia(e: number) {
  const sup: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
  return `10${String(e).split('').map((c) => sup[c]).join('')}`
}

export default function PrecipitaOuNao() {
  const [ag, setAg] = useState(-6)
  const [cl, setCl] = useState(-3)
  const q = Math.pow(10, ag + cl)
  const situacao = q > KPS * 1.05 ? 'precipita' : q < KPS * 0.95 ? 'dissolve' : 'saturada'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Misture prata e cloreto: precipita?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="[Ag⁺]: expoente de 10, em mol/L" valor={ag} min={-8} max={-1} aoMudar={setAg} />
        <Deslizante rotulo="[Cl⁻]: expoente de 10, em mol/L" valor={cl} min={-8} max={-1} aoMudar={setCl} />
      </div>
      <div className="mt-3 flex items-center gap-4">
        <svg viewBox="0 0 60 80" className="h-20 w-16 shrink-0" role="img" aria-label={situacao === 'precipita' ? 'Tubo com pó branco no fundo' : 'Tubo transparente'}>
          <path d="M15 4 h30 v60 a15 15 0 0 1 -30 0 z" fill="var(--color-azul-claro)" stroke="var(--color-texto)" strokeWidth={2} />
          {situacao === 'precipita' && <path d="M16 62 h28 a14 14 0 0 1 -28 0 z" fill="var(--color-superficie)" stroke="var(--color-suave)" strokeWidth={1} />}
        </svg>
        <div className="grid flex-1 grid-cols-2 gap-2 text-center text-sm">
          <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Q = [Ag⁺][Cl⁻]</p><p className="font-serif text-xl">{potencia(ag + cl)}</p></div>
          <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Kps do AgCl</p><p className="font-serif text-xl">1,8 × 10⁻¹⁰</p></div>
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {situacao === 'precipita'
          ? <><strong>Q maior que Kps: precipita.</strong> Há mais íons do que a água consegue manter dissolvidos. Forma-se um pó branco de cloreto de prata, até o produto das concentrações cair ao valor do Kps.</>
          : situacao === 'saturada'
            ? <><strong>Q igual ao Kps: solução saturada.</strong> Está no limite: um pouco mais de qualquer um dos íons e começa a precipitar.</>
            : <><strong>Q menor que Kps: não precipita.</strong> A água ainda consegue manter todos esses íons dissolvidos.</>}
      </p>
    </div>
  )
}
