import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Faixas simplificadas, para estudo. O diagnóstico exige várias medidas feitas por um profissional.
function classifica(s: number, d: number) {
  if (s < 90 || d < 60) return { txt: 'baixa. Se vier com tontura ou desmaio, procure um médico.', cor: 'var(--color-azul)' }
  if (s < 120 && d < 80) return { txt: 'dentro do esperado para um adulto em repouso.', cor: 'var(--color-verde)' }
  if (s < 140 && d < 90) return { txt: 'um pouco acima do ideal. Vale acompanhar.', cor: 'var(--color-amarelo)' }
  return { txt: 'alta. Se for assim em várias medidas, é hipertensão, e precisa de acompanhamento médico.', cor: 'var(--color-coral)' }
}

export default function PressaoArterial() {
  const [s, setS] = useState(120)
  const [d, setD] = useState(80)
  const c = classifica(s, d)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pressão arterial: dois números</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Sistólica (coração aperta), mmHg" valor={s} min={80} max={200} passo={5} aoMudar={setS} />
        <Deslizante rotulo="Diastólica (coração relaxa), mmHg" valor={d} min={40} max={120} passo={5} aoMudar={setD} />
      </div>
      <p className="mt-3 text-center font-serif text-3xl" style={{ color: c.cor }}>{s} por {d}</p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Pressão {c.txt} Isto é só para estudo e não serve de diagnóstico: a pressão varia ao longo do dia, e quem mede e interpreta é um profissional de saúde.
      </p>
    </div>
  )
}
