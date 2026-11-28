import type { ReactNode } from 'react'

// Caixa que explica de forma lúdica (história, brincadeira, comparação do dia a dia)
// um trecho que costuma pesar: fórmula, regra ou ideia abstrata. Não rende XP e não é obrigatória.
// Fica sempre aberta (pedido do dono).
export default function Brincando({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border-2 border-dashed border-azul/40 bg-azul-claro">
      <div className="px-4 pt-4 sm:px-5">
        <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-azul-texto">Explicação lúdica</span>
        <span className="block font-semibold leading-snug">{titulo}</span>
      </div>
      <div className="space-y-5 px-4 pb-5 pt-4 sm:px-5">{children}</div>
    </section>
  )
}
