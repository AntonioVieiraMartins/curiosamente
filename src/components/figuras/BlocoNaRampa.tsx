import { cor, Seta } from './pecas'

// Bloco parado numa rampa: peso para baixo, normal perpendicular à rampa e atrito subindo a rampa
export default function BlocoNaRampa() {
  const angulo = Math.atan2(120, 300)
  const graus = (angulo * 180) / Math.PI
  const sobe = [Math.cos(angulo), -Math.sin(angulo)] // ao longo da rampa, para cima
  const fora = [-Math.sin(angulo), -Math.cos(angulo)] // perpendicular à rampa, para fora
  const c = [180 + fora[0] * 15, 120 + fora[1] * 15] // centro do bloco
  return (
    <svg viewBox="0 0 360 200" className="h-auto w-full" role="img" aria-label="Um bloco parado numa rampa. O peso aponta para baixo, a normal aponta para fora da rampa, perpendicular a ela, e o atrito aponta rampa acima, segurando o bloco.">
      <polygon points="30,180 330,180 330,60" fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <path d={`M70 180 A40 40 0 0 0 ${30 + 40 * Math.cos(angulo)} ${180 - 40 * Math.sin(angulo)}`} fill="none" stroke={cor.texto} strokeWidth={1.5} />
      <text x={80} y={175} fontSize={13} fill={cor.texto}>θ</text>
      <g transform={`translate(180 120) rotate(${-graus})`}>
        <rect x={-25} y={-30} width={50} height={30} rx={3} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      </g>
      <Seta x1={c[0]} y1={c[1]} x2={c[0]} y2={c[1] + 70} c={cor.coral} largura={3} />
      <text x={c[0] + 8} y={168} fontSize={13} fill={cor.texto}>Peso</text>
      <Seta x1={c[0]} y1={c[1]} x2={c[0] + fora[0] * 70} y2={c[1] + fora[1] * 70} c={cor.verde} largura={3} />
      <text x={c[0] + fora[0] * 70 - 6} y={c[1] + fora[1] * 70 + 2} fontSize={13} textAnchor="end" fill={cor.texto}>Normal</text>
      <Seta x1={c[0]} y1={c[1]} x2={c[0] + sobe[0] * 60} y2={c[1] + sobe[1] * 60} c={cor.amarelo} largura={3} />
      <text x={c[0] + sobe[0] * 60 + 6} y={c[1] + sobe[1] * 60 - 4} fontSize={13} fill={cor.texto}>Atrito</text>
    </svg>
  )
}
