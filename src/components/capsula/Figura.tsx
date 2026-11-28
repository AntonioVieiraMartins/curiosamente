import type { ReactNode } from 'react'
import { cartao } from '../ui/estilos'

// Moldura de uma ilustração dentro do texto (desenho em SVG que fica em src/components/figuras/).
// Serve para o que a pessoa teria de imaginar: a forma de uma bactéria, as partes de um vírus...
// A narração não lê o desenho; a legenda resume o que ele mostra.
export default function Figura({ legenda, children }: { legenda: string; children: ReactNode }) {
  return (
    <figure data-sem-narracao className={`${cartao} max-w-[65ch] p-3 sm:p-5`}>
      <div className="mx-auto w-full max-w-[520px]">{children}</div>
      <figcaption className="mt-3 border-t border-borda pt-3 text-[15px] leading-snug text-suave">{legenda}</figcaption>
    </figure>
  )
}
