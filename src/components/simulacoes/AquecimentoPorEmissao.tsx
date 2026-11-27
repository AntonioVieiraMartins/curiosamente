import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Regra aproximada (IPCC): cada 1.000 bilhões de toneladas de CO₂ emitidas somam cerca de 0,45 °C.
export default function AquecimentoPorEmissao() {
  const [acumulado, setAcumulado] = useState(2500)
  const aquece = (acumulado / 1000) * 0.45
  const anual = 40
  const marcas = [
    { nome: '1,5 °C', graus: 1.5 },
    { nome: '2 °C', graus: 2 },
  ]
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto esquenta com o CO₂ acumulado? (regra aproximada)</p>
      <div className="relative mt-3 h-6 rounded-full bg-fundo" role="img" aria-label={`Aquecimento de cerca de ${aquece.toFixed(1)} graus`}>
        <div className="h-full rounded-full bg-coral" style={{ width: `${Math.min(100, (aquece / 3) * 100)}%` }} />
        {marcas.map((m) => <div key={m.nome} className="absolute top-0 h-6 w-0.5 bg-texto" style={{ left: `${(m.graus / 3) * 100}%` }} />)}
      </div>
      <p className="mt-1 text-sm text-suave">Risca do meio: 1,5 °C. Risca mais à direita: 2 °C (escala até 3 °C).</p>
      <div className="mt-3">
        <Deslizante rotulo="CO₂ acumulado desde 1850 (bilhões de toneladas)" valor={acumulado} min={0} max={5000} passo={250} aoMudar={setAcumulado} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {acumulado.toLocaleString('pt-BR')} bilhões de toneladas somam cerca de <strong>{aquece.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} °C</strong> de aquecimento. As emissões atuais são cerca de {anual} bilhões de toneladas por ano, então cada ano de emissão acrescenta mais {(anual * 0.45 / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 3 })} °C. Valores aproximados: o clima real também depende de outros gases e do ritmo.
      </p>
    </div>
  )
}
