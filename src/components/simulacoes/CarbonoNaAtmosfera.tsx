import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Conta aproximada: cerca de 2,1 bilhões de toneladas de carbono equivalem a 1 ppm de CO2 no ar,
// e perto da metade do que emitimos fica na atmosfera (o resto vai para oceanos e plantas).
export default function CarbonoNaAtmosfera() {
  const [emissao, setEmissao] = useState(10)
  const [anos, setAnos] = useState(30)
  const inicial = 420
  const porAno = (emissao * 0.45) / 2.13
  const final = inicial + porAno * anos
  const w = (v: number) => ((v - 250) / (800 - 250)) * 100
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto CO₂ no ar? (conta aproximada, em ppm)</p>
      <div className="mt-3 space-y-2">
        {[
          { rot: 'Antes da indústria (cerca de 1750)', v: 280, c: 'var(--color-verde)' },
          { rot: 'Hoje (cerca de 420)', v: inicial, c: 'var(--color-amarelo)' },
          { rot: `Daqui a ${anos} anos`, v: final, c: 'var(--color-coral)' },
        ].map((b) => (
          <div key={b.rot}>
            <p className="text-[13px] text-suave">{b.rot}: <strong className="text-texto">{Math.round(b.v)} ppm</strong></p>
            <div className="h-5 rounded-full bg-fundo" role="img" aria-label={`${b.rot}: ${Math.round(b.v)} ppm`}>
              <div className="h-full rounded-full" style={{ width: `${Math.min(100, w(b.v))}%`, background: b.c }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Emissão por ano (bilhões de t de carbono)" valor={emissao} min={0} max={14} passo={1} aoMudar={setEmissao} />
        <Deslizante rotulo="Anos à frente" valor={anos} min={5} max={100} passo={5} aoMudar={setAnos} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com {emissao} bilhões de toneladas de carbono por ano, o CO₂ sobe cerca de {porAno.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} ppm por ano. {emissao === 0 ? 'Sem emissões, o nível pararia de subir (e oceanos e plantas aos poucos o reduziriam).' : 'O CO₂ do ar só cai se as emissões forem bem menores que o que oceanos e plantas absorvem.'} É um modelo simples, sem as variações naturais.
      </p>
    </div>
  )
}
