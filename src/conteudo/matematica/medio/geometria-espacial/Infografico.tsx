import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Geometria espacial em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-espacial"
      titulo="Geometria espacial em um olhar"
      desc="Poliedros têm vértices, arestas e faces com V menos A mais F igual a 2. Só existem cinco sólidos de Platão. Prismas e cilindros têm volume área da base vezes altura; pirâmides e cones, um terço disso. A esfera tem volume quatro terços pi r ao cubo e área quatro pi r ao quadrado. Cone, esfera e cilindro de mesmo raio estão na razão 1, 2, 3. Dobrando as medidas, a área vira 4 vezes e o volume 8 vezes. A lata ideal tem altura igual ao diâmetro."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Poliedros</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Euler: vértices − arestas + faces = 2</text>
      <text x={52} y={114} style={t12}>5 sólidos de Platão: tetraedro, cubo, octaedro, dodecaedro, icosaedro</text>

      <text x={40} y={160} style={t12}>Volumes</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Prisma e cilindro</text>
      <text x={52} y={218} style={t12}>V = área da base × h</text>
      <text x={52} y={238} style={t12}>cilindro: π·r²·h</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Pirâmide e cone</text>
      <text x={257} y={218} style={t12}>V = (área da base × h) ÷ 3</text>
      <text x={257} y={238} style={t12}>cone: π·r²·h ÷ 3</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Esfera</text>
      <text x={462} y={218} style={t12}>V = 4/3·π·r³</text>
      <text x={462} y={238} style={t12}>área = 4·π·r²</text>

      <text x={40} y={320} style={t12}>Para decidir</text>
      <rect x={40} y={332} width={190} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Escala k</text>
      <text x={52} y={378} style={t12}>área × k²</text>
      <text x={52} y={398} style={t12}>volume × k³</text>
      <rect x={245} y={332} width={190} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={257} y={356} style={t14}>Arquimedes</text>
      <text x={257} y={378} style={t12}>cone : esfera : cilindro</text>
      <text x={257} y={398} style={t12}>= 1 : 2 : 3</text>
      <rect x={450} y={332} width={190} height={96} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={462} y={356} style={t14}>Lata ideal</text>
      <text x={462} y={378} style={t12}>menos metal:</text>
      <text x={462} y={398} style={t12}>altura = 2 raios</text>

      <Historia y={470} texto="História: Platão, c. 360 a.C. · Arquimedes: esfera e cilindro · Euler, 1750" />
    </Moldura>
  )
}
