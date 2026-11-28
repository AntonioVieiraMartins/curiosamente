import { cor } from './pecas'

// Agudo, reto, obtuso e raso: o mesmo lado de baixo e o outro lado cada vez mais aberto
export default function TiposDeAngulo() {
  const tipos = [
    { graus: 45, nome: 'Agudo', l1: 'menor', l2: 'que 90°', c: cor.verde },
    { graus: 90, nome: 'Reto', l1: '90°', l2: '', c: cor.azul },
    { graus: 135, nome: 'Obtuso', l1: 'entre 90°', l2: 'e 180°', c: cor.amarelo },
    { graus: 180, nome: 'Raso', l1: '180°', l2: '', c: cor.coral },
  ]
  return (
    <svg viewBox="0 0 340 138" className="h-auto w-full" role="img" aria-label="Quatro ângulos lado a lado. Agudo, com abertura menor que 90 graus; reto, com 90 graus e um quadradinho no canto; obtuso, entre 90 e 180 graus; e raso, com 180 graus, em que os lados formam uma reta.">
      {tipos.map((t, k) => {
        const cx = 42 + 85 * k, cy = 70, L = 35
        const a = (t.graus * Math.PI) / 180
        const fim = [cx + L * Math.cos(a), cy - L * Math.sin(a)]
        const arco = [cx + 13 * Math.cos(a), cy - 13 * Math.sin(a)]
        return (
          <g key={t.nome}>
            {t.graus === 90
              ? <path d={`M${cx + 11} ${cy} V${cy - 11} H${cx}`} fill="none" stroke={t.c} strokeWidth={1.8} />
              : <path d={`M${cx + 13} ${cy} A13 13 0 0 0 ${arco[0]} ${arco[1]}`} fill="none" stroke={t.c} strokeWidth={1.8} />}
            <line x1={cx} y1={cy} x2={cx + L} y2={cy} stroke={cor.texto} strokeWidth={2.5} strokeLinecap="round" />
            <line x1={cx} y1={cy} x2={fim[0]} y2={fim[1]} stroke={cor.texto} strokeWidth={2.5} strokeLinecap="round" />
            <circle cx={cx} cy={cy} r={3} fill={cor.texto} />
            <text x={cx} y={100} fontSize={13} fontWeight={600} textAnchor="middle" fill={t.c}>{t.nome}</text>
            <text x={cx} y={116} fontSize={12} textAnchor="middle" fill={cor.texto}>{t.l1}</text>
            {t.l2 && <text x={cx} y={132} fontSize={12} textAnchor="middle" fill={cor.texto}>{t.l2}</text>}
          </g>
        )
      })}
    </svg>
  )
}
