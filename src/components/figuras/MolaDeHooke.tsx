import { cor, Seta } from './pecas'

// A mesma mola solta e esticada: a força F = k · x depende de quanto ela esticou (x), não do tamanho dela
function mola(x0: number, x1: number, y: number) {
  const n = 12
  const passo = (x1 - x0 - 20) / n
  const pts = [`${x0},${y}`, `${x0 + 10},${y}`]
  for (let k = 0; k < n; k++) pts.push(`${x0 + 10 + passo * (k + 0.5)},${y + (k % 2 === 0 ? -10 : 10)}`)
  pts.push(`${x1 - 10},${y}`, `${x1},${y}`)
  return <polyline points={pts.join(' ')} fill="none" stroke={cor.texto} strokeWidth={2} strokeLinejoin="round" />
}

export default function MolaDeHooke() {
  return (
    <svg viewBox="0 0 400 210" className="h-auto w-full" role="img" aria-label="Uma mola presa a uma parede, desenhada duas vezes. Em cima, solta, com um bloco na ponta. Embaixo, a mesma mola esticada por uma força F para a direita. A diferença entre as duas posições do bloco é a deformação x.">
      <line x1={30} y1={25} x2={30} y2={170} stroke={cor.texto} strokeWidth={3} />
      {mola(30, 170, 60)}
      <rect x={170} y={42} width={36} height={36} rx={4} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <text x={216} y={65} fontSize={12} fill={cor.suave}>solta</text>
      {mola(30, 240, 140)}
      <rect x={240} y={122} width={36} height={36} rx={4} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <Seta x1={276} y1={140} x2={350} y2={140} c={cor.coral} largura={3} />
      <text x={314} y={128} fontSize={13} textAnchor="middle" fill={cor.coral}>F = k · x</text>
      <line x1={170} y1={42} x2={170} y2={182} stroke={cor.suave} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={240} y1={160} x2={240} y2={182} stroke={cor.suave} strokeWidth={1.2} strokeDasharray="4 3" />
      <path d="M170 176 V182 H240 V176" fill="none" stroke={cor.amarelo} strokeWidth={2} />
      <text x={205} y={200} fontSize={12} textAnchor="middle" fill={cor.amarelo}>x (quanto esticou)</text>
    </svg>
  )
}
