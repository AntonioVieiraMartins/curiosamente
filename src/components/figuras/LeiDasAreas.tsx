import { cor } from './pecas'

// Segunda lei de Kepler. Elipse exagerada (a = 130, b = 100, excentricidade 0,64) com o Sol num foco.
// As duas fatias foram calculadas pela anomalia excêntrica E para terem a mesma área:
// perto do Sol, E de -1,04 a 1,04; longe, E de π-0,3 a π+0,3 (E - e·sen E dá cerca de 0,489 nas duas).
export default function LeiDasAreas() {
  const cx = 160, cy = 105, a = 130, b = 100
  const c = Math.sqrt(a * a - b * b)
  const p = (e: number) => [cx - a * Math.cos(e), cy - b * Math.sin(e)]
  const [p1, p2] = [p(1.04), p(-1.04)]
  const [p3, p4] = [p(Math.PI - 0.3), p(Math.PI + 0.3)]
  const sol = [cx - c, cy]
  const fatia = { fill: cor.amarelo, fillOpacity: 0.25, stroke: cor.amarelo, strokeWidth: 1.5 }
  return (
    <svg viewBox="0 0 320 262" className="h-auto w-full" role="img" aria-label="A órbita de um planeta em forma de elipse, com o Sol num dos focos. Duas fatias com a mesma área: uma curta e larga perto do Sol e outra comprida e fina longe dele. O planeta percorre as duas no mesmo tempo, por isso anda mais rápido perto do Sol.">
      <ellipse cx={cx} cy={cy} rx={a} ry={b} fill="none" stroke={cor.suave} strokeWidth={1.5} strokeDasharray="4 4" />
      <path d={`M${sol[0]} ${sol[1]} L${p1[0]} ${p1[1]} A${a} ${b} 0 0 0 ${p2[0]} ${p2[1]} Z`} {...fatia} />
      <path d={`M${sol[0]} ${sol[1]} L${p3[0]} ${p3[1]} A${a} ${b} 0 0 1 ${p4[0]} ${p4[1]} Z`} {...fatia} />
      <circle cx={sol[0]} cy={sol[1]} r={9} fill={cor.amarelo} />
      <text x={sol[0] - 12} y={sol[1] + 25} fontSize={12} textAnchor="middle" fill={cor.texto}>Sol</text>
      <circle cx={cx - a} cy={cy} r={5} fill={cor.azul} />
      <circle cx={cx + a} cy={cy} r={5} fill={cor.azul} />
      <text x={80} y={224} fontSize={12} textAnchor="middle" fill={cor.texto}>perto do Sol:</text>
      <text x={80} y={239} fontSize={12} textAnchor="middle" fill={cor.texto}>anda mais rápido</text>
      <text x={245} y={224} fontSize={12} textAnchor="middle" fill={cor.texto}>longe do Sol:</text>
      <text x={245} y={239} fontSize={12} textAnchor="middle" fill={cor.texto}>anda mais devagar</text>
      <text x={160} y={258} fontSize={12} textAnchor="middle" fill={cor.suave}>as duas fatias têm a mesma área (mesmo tempo)</text>
    </svg>
  )
}
