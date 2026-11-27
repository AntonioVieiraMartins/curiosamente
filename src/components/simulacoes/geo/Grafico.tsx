import { useId } from 'react'
import type { ReactNode } from 'react'

export type Curva = {
  f: (x: number) => number | null // null = não desenha (fora do domínio)
  cor?: string
  tracejado?: boolean
  largura?: number
}

type Escala = { X: (x: number) => number; Y: (y: number) => number }
type Props = {
  aria: string
  xmin: number
  xmax: number
  ymin: number
  ymax: number
  curvas?: Curva[]
  passoX?: number
  passoY?: number
  children?: (e: Escala) => ReactNode // desenhos por cima (pontos, setas...)
}

const L = 300
const A = 210
const M = 26

// Gráfico de funções com eixos, quadriculado e números; as simulações de função usam este mesmo desenho
export default function Grafico({ aria, xmin, xmax, ymin, ymax, curvas = [], passoX = 1, passoY = 1, children }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const X = (x: number) => M + ((x - xmin) / (xmax - xmin)) * (L - M - 8)
  const Y = (y: number) => A - M - ((y - ymin) / (ymax - ymin)) * (A - M - 8)
  const marcasX: number[] = []
  for (let x = Math.ceil(xmin / passoX) * passoX; x <= xmax + 1e-9; x += passoX) marcasX.push(Math.round(x * 1000) / 1000)
  const marcasY: number[] = []
  for (let y = Math.ceil(ymin / passoY) * passoY; y <= ymax + 1e-9; y += passoY) marcasY.push(Math.round(y * 1000) / 1000)
  const eixoX = ymin <= 0 && ymax >= 0 ? Y(0) : A - M
  const eixoY = xmin <= 0 && xmax >= 0 ? X(0) : M

  const caminho = (f: Curva['f']) => {
    let d = ''
    let aberto = false
    const n = 300
    for (let i = 0; i <= n; i++) {
      const x = xmin + ((xmax - xmin) * i) / n
      const y = f(x)
      if (y === null || !Number.isFinite(y) || y > ymax * 3 + 100 || y < ymin * 3 - 100) {
        aberto = false
        continue
      }
      d += `${aberto ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)} `
      aberto = true
    }
    return d
  }

  return (
    <svg viewBox={`0 0 ${L} ${A}`} className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={aria}>
      <defs>
        <clipPath id={id}>
          <rect x={M} y={8} width={L - M - 8} height={A - M - 8} />
        </clipPath>
      </defs>
      {marcasX.map((x) => (
        <g key={`x${x}`}>
          <line x1={X(x)} y1={8} x2={X(x)} y2={A - M} stroke="var(--color-borda)" strokeWidth="0.6" />
          <text x={X(x)} y={A - M + 12} textAnchor="middle" fontSize="8" fill="var(--color-suave)">{x}</text>
        </g>
      ))}
      {marcasY.map((y) => (
        <g key={`y${y}`}>
          <line x1={M} y1={Y(y)} x2={L - 8} y2={Y(y)} stroke="var(--color-borda)" strokeWidth="0.6" />
          <text x={M - 4} y={Y(y) + 3} textAnchor="end" fontSize="8" fill="var(--color-suave)">{y}</text>
        </g>
      ))}
      <line x1={M} y1={eixoX} x2={L - 8} y2={eixoX} stroke="var(--color-texto)" strokeOpacity="0.7" strokeWidth="1.2" />
      <line x1={eixoY} y1={8} x2={eixoY} y2={A - M} stroke="var(--color-texto)" strokeOpacity="0.7" strokeWidth="1.2" />
      <g clipPath={`url(#${id})`}>
        {curvas.map((c, i) => (
          <path
            key={i}
            d={caminho(c.f)}
            fill="none"
            stroke={c.cor ?? 'var(--color-azul)'}
            strokeWidth={c.largura ?? 2.5}
            strokeDasharray={c.tracejado ? '5 4' : undefined}
            strokeLinejoin="round"
          />
        ))}
        {children?.({ X, Y })}
      </g>
    </svg>
  )
}
