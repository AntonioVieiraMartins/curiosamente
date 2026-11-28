import type { ReactNode } from 'react'
import { cor, Seta } from './pecas'

// Os quatro tipos de reação com bolinhas: síntese, decomposição, simples troca e dupla troca
const cores: Record<string, string> = { A: cor.azul, B: cor.coral, C: cor.verde, D: cor.amarelo }

function linha(tokens: string[], y: number) {
  let x = 100
  const partes: ReactNode[] = []
  tokens.forEach((t, i) => {
    if (t === '+') {
      partes.push(<text key={i} x={x + 6} y={y + 5} fontSize={14} textAnchor="middle" fill={cor.texto}>+</text>)
      x += 18
    } else if (t === '>') {
      partes.push(<Seta key={i} x1={x} y1={y} x2={x + 26} y2={y} c={cor.suave} />)
      x += 34
    } else {
      t.split('').forEach((letra, j) => {
        const cx = x + 9 + j * 18
        partes.push(
          <g key={`${i}-${j}`}>
            <circle cx={cx} cy={y} r={9} fill={cores[letra]} fillOpacity={0.25} stroke={cores[letra]} strokeWidth={2} />
            <text x={cx} y={y + 4} fontSize={12} textAnchor="middle" fill={cor.texto}>{letra}</text>
          </g>,
        )
      })
      x += t.length * 18 + 6
    }
  })
  return partes
}

export default function TiposDeReacao() {
  const tipos = [
    { nome: 'Síntese', tokens: ['A', '+', 'B', '>', 'AB'] },
    { nome: 'Decomposição', tokens: ['AB', '>', 'A', '+', 'B'] },
    { nome: 'Simples troca', tokens: ['A', '+', 'BC', '>', 'AC', '+', 'B'] },
    { nome: 'Dupla troca', tokens: ['AB', '+', 'CD', '>', 'AD', '+', 'CB'] },
  ]
  return (
    <svg viewBox="0 0 340 186" className="h-auto w-full" role="img" aria-label="Quatro linhas com bolinhas. Síntese: A mais B vira AB. Decomposição: AB vira A mais B. Simples troca: A mais BC vira AC mais B. Dupla troca: AB mais CD vira AD mais CB.">
      {tipos.map((t, i) => (
        <g key={t.nome}>
          <text x={8} y={30 + i * 44} fontSize={12} fontWeight={600} fill={cor.texto}>{t.nome}</text>
          {linha(t.tokens, 26 + i * 44)}
        </g>
      ))}
    </svg>
  )
}
