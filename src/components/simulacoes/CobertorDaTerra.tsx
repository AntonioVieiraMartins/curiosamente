import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo de brinquedo: o efeito estufa natural vale cerca de +33 °C. Aqui ele é proporcional à "grossura do cobertor".
export default function CobertorDaTerra() {
  const [forca, setForca] = useState(100)
  const temp = -18 + 33 * (forca / 100)
  const largura = ((temp + 20) / 60) * 100
  const comentario =
    forca === 0 ? 'Sem cobertor: um planeta gelado, onde a água viraria gelo.' :
    forca < 100 ? 'Cobertor fino demais: a Terra ficaria mais fria que hoje.' :
    forca === 100 ? 'O efeito estufa natural: a temperatura média de cerca de 15 °C que deixa a vida possível.' :
    'Cobertor mais grosso: a Terra esquenta. É o que os gases emitidos pelos humanos estão fazendo, em pequena escala.'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O cobertor de gases (modelo de brinquedo)</p>
      <div className="mt-3 h-6 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`Temperatura média: ${Math.round(temp)} graus`}>
        <div className="h-full rounded-full" style={{ width: `${Math.max(2, Math.min(100, largura))}%`, background: temp < 0 ? 'var(--color-azul)' : temp < 20 ? 'var(--color-verde)' : 'var(--color-coral)' }} />
      </div>
      <p className="mt-1 text-sm text-suave">Temperatura média da Terra: <strong className="text-texto">{Math.round(temp)} °C</strong></p>
      <div className="mt-3">
        <Deslizante rotulo="Força do efeito estufa (100 = o natural de hoje)" valor={forca} min={0} max={130} passo={10} aoMudar={setForca} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">{comentario}</p>
    </div>
  )
}
