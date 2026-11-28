import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Imunidade e vacinas em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-imunidade-e-vacinas"
      titulo="Imunidade e vacinas em um olhar"
      desc="O corpo tem três linhas de defesa: barreiras como pele e muco, a defesa inata com fagócitos e inflamação, e a defesa adaptativa com linfócitos e anticorpos. O anticorpo se encaixa num antígeno específico. A resposta secundária é mais rápida e maior por causa da memória. A vacina dá imunidade ativa; o soro, passiva. Com muita gente vacinada, o surto se apaga."
      altura={532}
    >
      <text x={40} y={56} style={t12}>As três linhas de defesa</text>
      <Caixa x={40} y={68} w={194} h={64} cor="amarelo" titulo="Barreiras" sub="pele, muco, ácido" />
      <Caixa x={242} y={68} w={194} h={64} cor="coral" titulo="Inata" sub="fagócitos, inflamação" />
      <Caixa x={444} y={68} w={194} h={64} cor="azul" titulo="Adaptativa" sub="linfócitos e anticorpos" />
      <text x={40} y={164} style={t12}>Os linfócitos</text>
      <Caixa x={40} y={176} w={194} h={64} cor="azul" titulo="Linfócito B" sub="fabrica anticorpos" />
      <Caixa x={242} y={176} w={194} h={64} cor="verde" titulo="T auxiliar" sub="comanda a defesa" />
      <Caixa x={444} y={176} w={194} h={64} cor="coral" titulo="T citotóxico" sub="mata células infectadas" />
      <text x={40} y={272} style={t12}>Como ficar protegido</text>
      <Caixa x={40} y={284} w={296} h={64} cor="verde" titulo="Ativa" sub="doença ou vacina: dura muito" />
      <Caixa x={344} y={284} w={296} h={64} cor="amarelo" titulo="Passiva" sub="leite, placenta, soro: dura pouco" />
      <text x={40} y={380} style={t12}>Números para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>1º contato: anticorpos em 5 a 10 dias. 2º contato: em 2 ou 3 dias, muito mais.</text>
      <text x={52} y={444} style={t12}>Imunidade coletiva: cerca de 1 − 1/R0 imune. Sarampo: mais de 90%.</text>
      <Historia y={498} texto="História: Jenner, 1796 · Metchnikoff, 1882 · Pasteur, 1885 · Behring, 1890 · varíola erradicada, 1980" />
    </Moldura>
  )
}
