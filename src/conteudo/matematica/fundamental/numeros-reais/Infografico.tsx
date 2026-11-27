import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Números reais em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-numeros-reais"
      titulo="Números reais em um olhar"
      desc="Os números reais são os racionais mais os irracionais. Racionais viram fração e têm decimal finito ou periódico. Irracionais, como raiz de 2 e pi, têm decimal infinito sem repetição. Os conjuntos se encaixam: naturais dentro de inteiros, dentro de racionais, dentro de reais. A dízima 0,333 é um terço, e 0,999 é igual a 1."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Os conjuntos se encaixam</text>
      <ellipse cx={200} cy={170} rx={160} ry={100} fill={cores.cinza.fill} stroke={cores.cinza.stroke} strokeWidth={2} />
      <ellipse cx={190} cy={178} rx={118} ry={74} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} strokeWidth={2} />
      <ellipse cx={180} cy={186} rx={78} ry={50} fill={cores.azul.fill} stroke={cores.azul.stroke} strokeWidth={2} />
      <ellipse cx={170} cy={192} rx={38} ry={26} fill={cores.verde.fill} stroke={cores.verde.stroke} strokeWidth={2} />
      <text x={170} y={196} textAnchor="middle" style={t12}>ℕ</text>
      <text x={190} y={160} textAnchor="middle" style={t12}>ℤ</text>
      <text x={200} y={138} textAnchor="middle" style={t12}>ℚ</text>
      <text x={200} y={96} textAnchor="middle" style={t12}>ℝ</text>
      <Caixa x={400} y={80} w={240} h={56} cor="azul" titulo="Racional" sub="fração; decimal finito ou periódico" />
      <Caixa x={400} y={148} w={240} h={56} cor="coral" titulo="Irracional" sub="√2, π: infinito sem período" />
      <Caixa x={400} y={216} w={240} h={56} cor="verde" titulo="Real" sub="todos juntos, a reta inteira" />

      <text x={40} y={320} style={t12}>Dízima vira fração</text>
      <rect x={40} y={332} width={600} height={82} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t12}>x = 0,333…   10x = 3,333…   10x − x = 3</text>
      <text x={52} y={378} style={t12}>9x = 3, então x = 1/3.</text>
      <text x={52} y={402} style={t14}>E 0,999… = 1. Sim, é igual!</text>

      <text x={40} y={444} style={t12}>Intervalos: [a, b) inclui a e exclui b.</text>
      <rect x={40} y={456} width={600} height={34} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={478} style={t12}>Bolinha cheia inclui; bolinha vazia não inclui.</text>

      <Historia y={540} texto="História: Hipaso e √2 (Grécia) · Euclides · Lambert prova π irracional, 1761 · Dedekind, 1872" />
    </Moldura>
  )
}
