import { cor } from './pecas'

// Alguns genes do primeiro mapa genético (Sturtevant, 1913), no cromossomo X da mosca-da-fruta.
// Posições em unidades de mapa a partir do gene yellow.
const GENES = [
  { nome: 'corpo amarelo', pos: 0, cima: true },
  { nome: 'olho branco', pos: 1, cima: false },
  { nome: 'olho vermelhão', pos: 30.7, cima: true },
  { nome: 'asa miniatura', pos: 33.7, cima: false },
  { nome: 'asa rudimentar', pos: 57.6, cima: true },
]
const X = (p: number) => 34 + (p / 57.6) * 272

export default function MapaDeSturtevant() {
  return (
    <svg viewBox="0 0 340 130" className="h-auto w-full" role="img" aria-label="Mapa do cromossomo X da mosca-da-fruta com cinco genes em fila. Corpo amarelo na posição 0, olho branco em 1, olho vermelhão em 30,7, asa miniatura em 33,7 e asa rudimentar em 57,6 unidades de mapa.">
      <rect x={20} y={58} width={300} height={14} rx={7} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      {GENES.map((g) => {
        const x = X(g.pos)
        const yTexto = g.cima ? 24 : 104
        const yNum = g.cima ? 40 : 120
        return (
          <g key={g.nome}>
            <line x1={x} y1={54} x2={x} y2={76} stroke={cor.texto} strokeWidth={2} />
            <line x1={x} y1={g.cima ? 44 : 78} x2={x} y2={g.cima ? 54 : 92} stroke={cor.suave} strokeWidth={1} />
            <text x={x} y={yTexto} fontSize={12} textAnchor={g.pos <= 1 ? 'start' : g.pos > 50 ? 'end' : 'middle'} fill={cor.texto}>{g.nome}</text>
            <text x={x} y={yNum} fontSize={12} textAnchor={g.pos <= 1 ? 'start' : g.pos > 50 ? 'end' : 'middle'} fill={cor.suave}>{g.pos.toLocaleString('pt-BR')}</text>
          </g>
        )
      })}
    </svg>
  )
}
