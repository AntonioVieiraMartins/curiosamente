import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Diluir um ácido forte 10 vezes sobe o pH em 1 unidade. Perto de 7, a água pura "segura" o pH (ele nunca passa de 7).
export default function DiluirOAcido() {
  const [diluicoes, setDiluicoes] = useState(0)
  const hAcido = 0.1 / Math.pow(10, diluicoes) // HCl 0,1 mol/L começa em pH 1
  // soma do H⁺ do ácido com o da água (aproximação: [H⁺]² − c[H⁺] − 10⁻¹⁴ = 0)
  const h = (hAcido + Math.sqrt(hAcido * hAcido + 4e-14)) / 2
  const ph = -Math.log10(h)
  const volume = Math.pow(10, diluicoes) // em "copos" de 100 mL
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Diluir um ácido: o pH sobe, mas até onde?</p>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Diluições de 10×</p><p className="font-serif text-2xl">{diluicoes}</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">Volume</p><p className="font-serif text-2xl">{volume * 100 >= 1000 ? `${((volume * 100) / 1000).toLocaleString('pt-BR')} L` : `${volume * 100} mL`}</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-suave">pH</p><p className="font-serif text-2xl">{ph.toFixed(2).replace('.', ',')}</p></div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setDiluicoes((d) => Math.min(9, d + 1))} className="min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">Diluir mais 10 vezes</button>
        <button type="button" onClick={() => setDiluicoes(0)} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Começamos com 100 mL de ácido clorídrico de pH 1.{' '}
        {diluicoes < 5 ? 'Cada vez que o volume fica 10 vezes maior, o H⁺ fica 10 vezes mais espalhado, e o pH sobe exatamente 1.' : 'Agora o ácido está tão diluído que o H⁺ da própria água começa a pesar. O pH chega perto de 7, mas nunca passa: diluir um ácido nunca o transforma em base.'}
      </p>
    </div>
  )
}
