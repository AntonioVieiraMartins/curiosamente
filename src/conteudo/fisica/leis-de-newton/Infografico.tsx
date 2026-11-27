import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "As leis de Newton em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-leis-de-newton"
      titulo="As leis de Newton em um olhar"
      desc="Primeira lei: sem força resultante, o corpo mantém o repouso ou o movimento retilíneo uniforme. Segunda lei: a força resultante é igual à massa vezes a aceleração, F igual a m a. Terceira lei: ação e reação são iguais, opostas e agem em corpos diferentes. O peso é massa vezes g."
      altura={480}
    >
      <text x={40} y={56} style={t12}>As três leis</text>
      <rect x={40} y={68} width={190} height={110} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>1ª: inércia</text>
      <text x={52} y={114} style={t12}>sem força resultante,</text>
      <text x={52} y={132} style={t12}>nada muda: parado fica</text>
      <text x={52} y={150} style={t12}>parado, em movimento</text>
      <text x={52} y={168} style={t12}>segue em linha reta</text>
      <rect x={245} y={68} width={190} height={110} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={257} y={92} style={t14}>2ª: F = m · a</text>
      <text x={257} y={114} style={t12}>mais força, mais a</text>
      <text x={257} y={132} style={t12}>mais massa, menos a</text>
      <text x={257} y={150} style={t12}>1 N = 1 kg · m/s²</text>
      <rect x={450} y={68} width={190} height={110} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={462} y={92} style={t14}>3ª: ação e reação</text>
      <text x={462} y={114} style={t12}>iguais e opostas,</text>
      <text x={462} y={132} style={t12}>em corpos diferentes:</text>
      <text x={462} y={150} style={t12}>por isso não se</text>
      <text x={462} y={168} style={t12}>cancelam</text>

      <text x={40} y={210} style={t12}>Massa e peso</text>
      <rect x={40} y={222} width={600} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={246} style={t14}>P = m × g</text>
      <text x={52} y={268} style={t12}>massa (kg) é a mesma em todo lugar</text>
      <text x={52} y={288} style={t12}>peso (N) muda: na Terra 9,8 N por kg; na Lua, cerca de 1,6 N por kg</text>

      <text x={40} y={338} style={t12}>Como usar</text>
      <rect x={40} y={350} width={600} height={78} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={374} style={t14}>1) desenhe as forças  2) some com sinal  3) a = F ÷ m</text>
      <text x={52} y={396} style={t12}>força resultante zero: velocidade constante (inclusive parado)</text>
      <text x={52} y={416} style={t12}>força resultante diferente de zero: a velocidade muda</text>

      <Historia y={462} texto="História: Galileu e a inércia, 1638 · Newton publica os Principia, 1687" />
    </Moldura>
  )
}
