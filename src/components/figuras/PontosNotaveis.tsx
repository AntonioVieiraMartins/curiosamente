import { cor } from './pecas'

// Os quatro pontos notáveis, calculados no mesmo triângulo acutângulo (então os quatro ficam dentro dele)
type P = [number, number]
const soma = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]]
const vezes = (a: P, k: number): P => [a[0] * k, a[1] * k]
const meio = (a: P, b: P): P => vezes(soma(a, b), 0.5)
const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1])
// Pé da perpendicular de p sobre a reta ab
function pe(p: P, a: P, b: P): P {
  const d: P = [b[0] - a[0], b[1] - a[1]]
  const t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1])
  return soma(a, vezes(d, t))
}

function Quadro({ dx, dy, tipo }: { dx: number; dy: number; tipo: 'baricentro' | 'incentro' | 'circuncentro' | 'ortocentro' }) {
  const A: P = [dx + 25, dy + 128], B: P = [dx + 145, dy + 128], C: P = [dx + 65, dy + 43]
  const a = dist(B, C), b = dist(A, C), c = dist(A, B)
  const area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2
  const O: P = [dx + 85, 0]
  O[1] = A[1] - Math.sqrt((a * b * c / (4 * area)) ** 2 - (O[0] - A[0]) ** 2) // circuncentro: em x = meio de AB
  const R = dist(O, A)
  const I: P = vezes(soma(soma(vezes(A, a), vezes(B, b)), vezes(C, c)), 1 / (a + b + c))
  const r = (2 * area) / (a + b + c)
  const G: P = vezes(soma(soma(A, B), C), 1 / 3)
  const H: P = soma(soma(soma(A, B), C), vezes(O, -2))
  const cfg = {
    baricentro: { c: cor.azul, ponto: G, linhas: [[A, meio(B, C)], [B, meio(A, C)], [C, meio(A, B)]], nome: 'medianas' },
    incentro: { c: cor.verde, ponto: I, linhas: [[A, vezes(soma(vezes(B, b), vezes(C, c)), 1 / (b + c))], [B, vezes(soma(vezes(A, a), vezes(C, c)), 1 / (a + c))], [C, vezes(soma(vezes(A, a), vezes(B, b)), 1 / (a + b))]], nome: 'bissetrizes' },
    circuncentro: { c: cor.coral, ponto: O, linhas: [[meio(A, B), O], [meio(B, C), O], [meio(A, C), O]], nome: 'mediatrizes' },
    ortocentro: { c: cor.amarelo, ponto: H, linhas: [[A, pe(A, B, C)], [B, pe(B, A, C)], [C, pe(C, A, B)]], nome: 'alturas' },
  }[tipo]
  return (
    <g>
      <text x={dx + 85} y={dy + 18} fontSize={13} fontWeight={600} textAnchor="middle" fill={cfg.c}>{tipo[0].toUpperCase() + tipo.slice(1)}</text>
      {tipo === 'circuncentro' && <circle cx={O[0]} cy={O[1]} r={R} fill="none" stroke={cor.coral} strokeWidth={1} strokeDasharray="4 3" />}
      {tipo === 'incentro' && <circle cx={I[0]} cy={I[1]} r={r} fill="none" stroke={cor.verde} strokeWidth={1} strokeDasharray="4 3" />}
      <polygon points={[A, B, C].map((p) => p.join(',')).join(' ')} fill={cor.superficie} fillOpacity={0.6} stroke={cor.texto} strokeWidth={2} />
      {cfg.linhas.map(([p, q]) => <line key={`${p.join()}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={cfg.c} strokeWidth={1.6} />)}
      <circle cx={cfg.ponto[0]} cy={cfg.ponto[1]} r={4.5} fill={cfg.c} />
      <text x={dx + 85} y={dy + 186} fontSize={12} textAnchor="middle" fill={cor.texto}>encontro das {cfg.nome}</text>
    </g>
  )
}

export default function PontosNotaveis() {
  return (
    <svg viewBox="0 0 340 392" className="h-auto w-full" role="img" aria-label="Quatro cópias do mesmo triângulo. Na primeira, as três medianas se cruzam no baricentro. Na segunda, as três bissetrizes se cruzam no incentro, centro do círculo que cabe dentro. Na terceira, as três mediatrizes se cruzam no circuncentro, centro do círculo que passa pelos vértices. Na quarta, as três alturas se cruzam no ortocentro.">
      <Quadro dx={0} dy={0} tipo="baricentro" />
      <Quadro dx={170} dy={0} tipo="incentro" />
      <Quadro dx={0} dy={196} tipo="circuncentro" />
      <Quadro dx={170} dy={196} tipo="ortocentro" />
    </svg>
  )
}
