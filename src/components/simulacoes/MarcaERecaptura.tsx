import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Como contar bichos sem contar todos: marca um grupo, solta, captura de novo e usa a proporção
export default function MarcaERecaptura() {
  const [marcados, setMarcados] = useState(50)
  const [amostra, setAmostra] = useState(60)
  const [r, setR] = useState<{ real: number; achados: number } | null>(null)

  const rodar = () => {
    // População verdadeira escondida entre 300 e 1200
    const real = 300 + Math.floor(Math.random() * 901)
    let restamMarcados = marcados
    let restam = real
    let achados = 0
    for (let i = 0; i < amostra; i++) {
      if (Math.random() < restamMarcados / restam) { achados++; restamMarcados-- }
      restam--
    }
    setR({ real, achados })
  }
  const estimativa = r && r.achados > 0 ? Math.round((marcados * amostra) / r.achados) : null
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Marca e recaptura: quantos peixes tem no lago?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Peixes marcados e soltos" valor={marcados} min={20} max={200} passo={10} aoMudar={(v) => { setMarcados(v); setR(null) }} />
        <Deslizante rotulo="Peixes pescados na 2ª vez" valor={amostra} min={20} max={200} passo={10} aoMudar={(v) => { setAmostra(v); setR(null) }} />
      </div>
      <button type="button" onClick={rodar} className="mt-3 min-h-11 rounded-full bg-texto px-5 text-[14px] font-semibold text-white">Pescar de novo</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {r === null ? 'Há um lago com um número escondido de peixes. Você marcou e soltou alguns. Agora aperte para pescar uma segunda amostra.' : (
          <>Na segunda pesca, vieram {amostra} peixes e {r.achados} estavam marcados. Estimativa: {marcados} · {amostra} ÷ {r.achados} = <strong>{estimativa ?? 'indefinida (nenhum marcado)'}</strong> peixes. O número real era {r.real}. {estimativa !== null && Math.abs(estimativa - r.real) / r.real > 0.25 ? 'Errou bastante: amostras pequenas dão estimativas ruins. Tente marcar e pescar mais.' : 'Boa aproximação!'}</>
        )}
      </p>
    </div>
  )
}
