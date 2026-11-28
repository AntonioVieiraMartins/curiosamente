// Peças de desenho reaproveitadas pelas figuras (SVG). Só cores do tema.

export const cor = {
  texto: 'var(--color-texto)',
  suave: 'var(--color-suave)',
  verde: 'var(--color-verde)',
  verdeClaro: 'var(--color-verde-claro)',
  azul: 'var(--color-azul)',
  azulClaro: 'var(--color-azul-claro)',
  coral: 'var(--color-coral)',
  amarelo: 'var(--color-amarelo-escuro)',
  superficie: 'var(--color-superficie)',
}

// Vírus com envelope (como o da gripe ou o coronavírus): envelope, espículas, capsídeo e RNA.
// "semEspiculaEmbaixo" deixa um espaço para a figura desenhar a espícula de baixo à parte.
export function VirusEnvelopado({ cx, cy, r, semEspiculaEmbaixo = false }: { cx: number; cy: number; r: number; semEspiculaEmbaixo?: boolean }) {
  const espiculas = Array.from({ length: 12 }, (_, k) => k).filter((k) => !(semEspiculaEmbaixo && k === 3))
  return (
    <g>
      {espiculas.map((k) => {
        const a = (k * Math.PI) / 6
        const c = Math.cos(a)
        const s = Math.sin(a)
        return (
          <g key={k}>
            <line x1={cx + c * r} y1={cy + s * r} x2={cx + c * (r + r * 0.28)} y2={cy + s * (r + r * 0.28)} stroke={cor.coral} strokeWidth={2} />
            <circle cx={cx + c * (r + r * 0.36)} cy={cy + s * (r + r * 0.36)} r={Math.max(2, r * 0.1)} fill={cor.coral} />
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r={r} fill={cor.superficie} stroke={cor.coral} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={r * 0.62} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.6} />
      <path
        d={`M${cx - r * 0.4} ${cy} q ${r * 0.1} ${-r * 0.3} ${r * 0.2} 0 t ${r * 0.2} 0 t ${r * 0.2} 0 t ${r * 0.2} 0`}
        fill="none" stroke={cor.amarelo} strokeWidth={1.8} strokeLinecap="round"
      />
    </g>
  )
}

// Rótulo com linha que aponta para uma parte do desenho
export function Rotulo({ x, y, texto, ancora = 'middle', ate }: { x: number; y: number; texto: string; ancora?: 'start' | 'middle' | 'end'; ate?: [number, number, number, number] }) {
  return (
    <g>
      {ate && <line x1={ate[0]} y1={ate[1]} x2={ate[2]} y2={ate[3]} stroke={cor.suave} strokeWidth={1} />}
      <text x={x} y={y} fontSize={12} textAnchor={ancora} fill={cor.texto}>{texto}</text>
    </g>
  )
}
