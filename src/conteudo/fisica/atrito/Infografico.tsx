import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Atrito em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-atrito"
      titulo="Atrito em um olhar"
      desc="O atrito se opõe ao movimento ou à tendência de movimento. O atrito estático cresce até um máximo, mu estático vezes N. O atrito cinético vale mu cinético vezes N. Na rampa, o bloco escorrega quando tangente do ângulo supera mu. A distância de frenagem é v ao quadrado sobre dois mu g. No ar, a velocidade terminal ocorre quando a resistência iguala o peso."
      altura={480}
    >
      <text x={40} y={56} style={t12}>Dois tipos</text>
      <rect x={40} y={68} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Estático (parado)</text>
      <text x={52} y={114} style={t12}>cancela o empurrão, até um máximo</text>
      <text x={52} y={134} style={t12}>f máx = μₑ · N</text>
      <rect x={350} y={68} width={290} height={96} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={92} style={t14}>Cinético (escorregando)</text>
      <text x={362} y={114} style={t12}>valor mais ou menos fixo</text>
      <text x={362} y={134} style={t12}>f = μ_c · N (em geral menor)</text>

      <text x={40} y={196} style={t12}>Com a fórmula</text>
      <rect x={40} y={208} width={600} height={96} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={232} style={t14}>N = P no chão plano; f = μ · N</text>
      <text x={52} y={254} style={t12}>rampa: escorrega quando tan θ passa de μ</text>
      <text x={52} y={274} style={t12}>frenagem: d = v² ÷ (2 · μ · g); dobrar v quadruplica d</text>
      <text x={52} y={294} style={t12}>não depende da área de contato (modelo da escola)</text>

      <text x={40} y={336} style={t12}>No ar</text>
      <rect x={40} y={348} width={600} height={64} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={372} style={t14}>Resistência cresce com a velocidade</text>
      <text x={52} y={394} style={t12}>quando iguala o peso: velocidade terminal, e a velocidade para de crescer</text>

      <text x={40} y={440} style={t12}>Sem atrito não dá para andar, frear ou segurar um parafuso</text>

      <Historia y={470} texto="História: Leonardo da Vinci · Amontons, 1699 · Coulomb, séc. 18" />
    </Moldura>
  )
}
