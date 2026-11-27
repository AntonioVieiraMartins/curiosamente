import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { brl, passoBonito } from './financas'

// Guardar um valor fixo por mês (aportes no fim de cada mês): montante = A·((1 + i)^n − 1) ÷ i, a soma de uma PG
export default function PoupandoTodoMes() {
  const [a, setA] = useState(200)
  const [taxa, setTaxa] = useState(1)
  const [anos, setAnos] = useState(20)
  const i = taxa / 100
  const n = anos * 12
  const montante = (t: number) => (i === 0 ? a * t : (a * (Math.pow(1 + i, t) - 1)) / i)
  const guardado = (t: number) => a * t
  const maximo = montante(n)
  const passo = passoBonito(maximo)
  const topo = Math.ceil(maximo / passo) * passo

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Guardar um pouco todo mês</p>
      <Grafico aria="Total guardado (reta) e montante com juros (curva) ao longo dos meses" xmin={0} xmax={n} ymin={0} ymax={topo} passoX={Math.round(n / 4)} passoY={passo} curvas={[{ f: guardado, cor: 'var(--color-azul)' }, { f: montante, cor: 'var(--color-coral)' }]} />
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Guardado por mês (R$)" valor={a} min={50} max={1000} passo={50} aoMudar={setA} />
        <Deslizante rotulo="Rendimento (% ao mês)" valor={taxa} min={0} max={2} passo={0.1} aoMudar={setTaxa} />
        <Deslizante rotulo="Tempo (anos)" valor={anos} min={1} max={40} aoMudar={setAnos} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Em {anos} anos você colocou {brl(guardado(n))} do seu bolso. O montante é <strong>{brl(montante(n))}</strong>, então os juros trabalharam por {brl(montante(n) - guardado(n))}.
      </p>
    </div>
  )
}
