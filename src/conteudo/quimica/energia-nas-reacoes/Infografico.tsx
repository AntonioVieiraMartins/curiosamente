import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Energia nas reações em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-energia-nas-reacoes"
      titulo="Energia nas reações em um olhar"
      desc="Processos exotérmicos liberam calor e endotérmicos absorvem. O ΔH é a energia dos produtos menos a dos reagentes: negativo é exotérmico. Quebrar ligações custa energia e formar libera. A energia de ativação é o morro para a reação começar. A calorimetria usa q = m c ΔT. Pela lei de Hess, o ΔH não depende do caminho."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Dois tipos</text>
      <Caixa x={40} y={68} w={296} h={64} cor="coral" titulo="Exotérmico" sub="libera calor, ΔH < 0" />
      <Caixa x={344} y={68} w={296} h={64} cor="azul" titulo="Endotérmico" sub="absorve calor, ΔH > 0" />
      <text x={40} y={164} style={t12}>De onde vem a energia</text>
      <Caixa x={40} y={176} w={194} h={64} cor="azul" titulo="Quebrar" sub="custa energia" />
      <Caixa x={242} y={176} w={194} h={64} cor="coral" titulo="Formar" sub="libera energia" />
      <Caixa x={444} y={176} w={194} h={64} cor="amarelo" titulo="Ativação" sub="o morro inicial" />
      <text x={40} y={272} style={t12}>Medir e calcular</text>
      <Caixa x={40} y={284} w={194} h={64} cor="verde" titulo="q = m c ΔT" sub="calorimetria" />
      <Caixa x={242} y={284} w={194} h={64} cor="amarelo" titulo="4 · 4 · 9" sub="kcal por grama" />
      <Caixa x={444} y={284} w={194} h={64} cor="cinza" titulo="Hess" sub="soma de etapas" />
      <text x={40} y={380} style={t12}>Exemplos</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Exotérmicos: combustão, respiração, bolsa quente, condensação.</text>
      <text x={52} y={444} style={t12}>Endotérmicos: fotossíntese, derreter gelo, evaporar suor, bolsa fria.</text>
      <Historia y={498} texto="História: Black, 1761 · Lavoisier e Laplace, 1783 · Hess, 1840 · Joule, 1845 · Atwater, 1890s" />
    </Moldura>
  )
}
