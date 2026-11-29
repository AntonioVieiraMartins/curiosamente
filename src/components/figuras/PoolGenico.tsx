import { cor } from './pecas'

// Cinco indivíduos (dois alelos cada) despejam seus alelos num "pote": o conjunto gênico da população.
// AA, Aa, Aa, aa, AA = 6 alelos A e 4 alelos a, então p = 0,6 e q = 0,4.
const PESSOAS: [string, string][] = [['A', 'A'], ['A', 'a'], ['A', 'a'], ['a', 'a'], ['A', 'A']]
const POTE = ['A', 'A', 'A', 'A', 'A', 'A', 'a', 'a', 'a', 'a']
const corDe = (x: string) => (x === 'A' ? cor.azul : cor.coral)

export default function PoolGenico() {
  return (
    <svg viewBox="0 0 340 170" className="h-auto w-full" role="img" aria-label="Cinco pessoas, cada uma com dois alelos: A A, A a, A a, a a e A A. Os dez alelos vão para um pote, o conjunto gênico: seis alelos A, em azul, e quatro alelos a, em coral. A frequência de A é 6 em 10, ou 0,6, e a de a é 0,4.">
      <text x={78} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>5 pessoas</text>
      {PESSOAS.map((par, k) => (
        <g key={k} transform={`translate(${40} ${28 + k * 26})`}>
          <rect x={0} y={0} width={76} height={22} rx={11} fill={cor.superficie} stroke={cor.suave} />
          {par.map((a, j) => (
            <g key={j}>
              <circle cx={22 + j * 32} cy={11} r={8} fill={corDe(a)} />
              <text x={22 + j * 32} y={15} fontSize={12} textAnchor="middle" fill="white">{a}</text>
            </g>
          ))}
        </g>
      ))}
      <path d="M 132 90 h 40" stroke={cor.texto} strokeWidth={2} />
      <polygon points="172,84 184,90 172,96" fill={cor.texto} />
      <text x={258} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>conjunto gênico</text>
      <path d="M 200 36 v 98 a 14 14 0 0 0 14 14 h 88 a 14 14 0 0 0 14 -14 v -98" fill={cor.azulClaro} fillOpacity={0.35} stroke={cor.texto} strokeWidth={1.5} />
      {POTE.map((a, k) => {
        const x = 222 + (k % 4) * 24
        const y = 132 - Math.floor(k / 4) * 22
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={9} fill={corDe(a)} />
            <text x={x} y={y + 4} fontSize={12} textAnchor="middle" fill="white">{a}</text>
          </g>
        )
      })}
      <text x={258} y={52} fontSize={13} textAnchor="middle" fill={cor.azul}>A: 6 em 10 = 0,6</text>
      <text x={258} y={69} fontSize={13} textAnchor="middle" fill={cor.coral}>a: 4 em 10 = 0,4</text>
    </svg>
  )
}
