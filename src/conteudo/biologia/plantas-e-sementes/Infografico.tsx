import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Plantas, flores e sementes em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-plantas-e-sementes"
      titulo="Plantas, flores e sementes em um olhar"
      desc="As plantas se dividem em briófitas, pteridófitas, gimnospermas e angiospermas. A raiz absorve, o caule transporta pelo xilema e pelo floema, a folha faz fotossíntese, a flor faz a reprodução. O ovário vira fruto e o óvulo vira semente. Para germinar, a semente precisa de água, oxigênio e temperatura adequada. A auxina faz o caule se curvar para a luz."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Os quatro grupos</text>
      <Caixa x={40} y={68} w={144} h={64} cor="cinza" titulo="Briófitas" sub="sem vasos" />
      <Caixa x={192} y={68} w={144} h={64} cor="verde" titulo="Pteridófitas" sub="vasos, sem semente" />
      <Caixa x={344} y={68} w={144} h={64} cor="amarelo" titulo="Gimnospermas" sub="semente nua" />
      <Caixa x={496} y={68} w={144} h={64} cor="coral" titulo="Angiospermas" sub="flor e fruto" />
      <text x={40} y={164} style={t12}>As partes</text>
      <Caixa x={40} y={176} w={144} h={64} cor="amarelo" titulo="Raiz" sub="absorve" />
      <Caixa x={192} y={176} w={144} h={64} cor="verde" titulo="Caule" sub="transporta" />
      <Caixa x={344} y={176} w={144} h={64} cor="azul" titulo="Folha" sub="fotossíntese" />
      <Caixa x={496} y={176} w={144} h={64} cor="coral" titulo="Flor" sub="reprodução" />
      <text x={40} y={272} style={t12}>Da flor à nova planta</text>
      <Caixa x={40} y={284} w={144} h={64} cor="amarelo" titulo="Polinização" sub="pólen no estigma" />
      <Caixa x={192} y={284} w={144} h={64} cor="coral" titulo="Fruto" sub="o ovário cresce" />
      <Caixa x={344} y={284} w={144} h={64} cor="verde" titulo="Dispersão" sub="vento, bicho, água" />
      <Caixa x={496} y={284} w={144} h={64} cor="azul" titulo="Germinação" sub="água, ar, calor" />
      <text x={40} y={380} style={t12}>Para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Xilema leva água para cima; floema leva açúcar.</text>
      <text x={52} y={444} style={t12}>Auxina curva o caule para a luz; etileno amadurece os frutos.</text>
      <Historia y={498} texto="História: Teofrasto, 300 a.C. · Camerarius, 1694 · Darwin, 1880 · Went, 1928" />
    </Moldura>
  )
}
