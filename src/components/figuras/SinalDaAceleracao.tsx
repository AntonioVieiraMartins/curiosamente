import { cor, Seta } from './pecas'
import { Carrinho } from './PosicoesNoMru'

// Acelerando: aceleração no mesmo sentido da velocidade. Freando: no sentido contrário.
export default function SinalDaAceleracao() {
  const linhas = [
    { y: 50, titulo: 'Acelerando: a no mesmo sentido de v', freando: false },
    { y: 125, titulo: 'Freando: a no sentido contrário de v', freando: true },
  ]
  return (
    <svg viewBox="0 0 330 155" className="h-auto w-full" role="img" aria-label="Dois carros andando para a direita. No de cima, que acelera, a seta da velocidade e a da aceleração apontam para a direita. No de baixo, que freia, a velocidade aponta para a direita e a aceleração para a esquerda.">
      {linhas.map((l) => (
        <g key={l.y}>
          <text x={12} y={l.y - 30} fontSize={13} fontWeight={600} fill={cor.texto}>{l.titulo}</text>
          <Carrinho x={36} y={l.y} />
          <Seta x1={72} y1={l.y} x2={160} y2={l.y} c={cor.azul} largura={3} />
          <text x={116} y={l.y + 20} fontSize={12} textAnchor="middle" fill={cor.azul}>velocidade</text>
          <Seta x1={l.freando ? 260 : 185} y1={l.y} x2={l.freando ? 185 : 260} y2={l.y} c={cor.coral} largura={3} />
          <text x={222} y={l.y + 20} fontSize={12} textAnchor="middle" fill={cor.coral}>aceleração</text>
        </g>
      ))}
    </svg>
  )
}
