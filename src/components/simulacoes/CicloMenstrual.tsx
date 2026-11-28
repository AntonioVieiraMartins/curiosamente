import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Ciclo típico de 28 dias (ilustrativo): menstruação nos dias 1 a 5, ovulação perto do dia 14.
// O período fértil vai de uns 5 dias antes até 1 dia depois da ovulação.
const DIAS = 28
const estrogenio = (d: number) => 0.2 + 0.8 * Math.exp(-((d - 13) ** 2) / 8) + 0.35 * Math.exp(-((d - 21) ** 2) / 12)
const progesterona = (d: number) => 0.05 + 0.9 * Math.exp(-((d - 21) ** 2) / 14)
const lh = (d: number) => 0.1 + 0.9 * Math.exp(-((d - 14) ** 2) / 1.2)

function fase(d: number) {
  if (d <= 5) return { nome: 'Menstruação', explica: 'A camada interna do útero (endométrio), que não recebeu um embrião, descama e sai com um pouco de sangue.' }
  if (d <= 13) return { nome: 'Fase folicular', explica: 'Um folículo amadurece no ovário e solta estrogênio, que engrossa de novo o endométrio.' }
  if (d <= 15) return { nome: 'Ovulação', explica: 'Um pico de LH faz o ovário soltar o óvulo, que vive cerca de 24 horas na tuba uterina.' }
  return { nome: 'Fase lútea', explica: 'O que sobrou do folículo vira o corpo-lúteo e solta progesterona, que mantém o endométrio pronto. Sem gravidez, a progesterona cai e vem nova menstruação.' }
}

export default function CicloMenstrual() {
  const [dia, setDia] = useState(14)
  const X = (d: number) => 20 + ((d - 1) / (DIAS - 1)) * 280
  const linha = (f: (d: number) => number) => Array.from({ length: 109 }, (_, k) => 1 + k / 4).map((d) => `${X(d)},${110 - f(d) * 90}`).join(' ')
  const fertil = dia >= 9 && dia <= 15
  const f = fase(dia)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Um ciclo menstrual típico de 28 dias</p>
      <svg viewBox="0 0 310 140" className="mt-3 h-auto w-full" role="img" aria-label="Hormônios ao longo do ciclo">
        <rect x={X(1)} y={10} width={X(5) - X(1)} height={100} fill="color-mix(in srgb, var(--color-coral) 14%, white)" />
        <rect x={X(9)} y={10} width={X(15) - X(9)} height={100} fill="color-mix(in srgb, var(--color-verde) 14%, white)" />
        <line x1={20} y1={110} x2={300} y2={110} stroke="var(--color-borda)" />
        <polyline points={linha(estrogenio)} fill="none" stroke="var(--color-azul)" strokeWidth={2} />
        <polyline points={linha(progesterona)} fill="none" stroke="var(--color-amarelo-escuro)" strokeWidth={2} />
        <polyline points={linha(lh)} fill="none" stroke="var(--color-coral)" strokeWidth={2} strokeDasharray="4 2" />
        <line x1={X(dia)} y1={10} x2={X(dia)} y2={110} stroke="var(--color-texto)" strokeWidth={1.5} />
        <text x={20} y={126} fontSize={10} fill="var(--color-azul)">estrogênio</text>
        <text x={110} y={126} fontSize={10} fill="var(--color-amarelo-escuro)">progesterona</text>
        <text x={215} y={126} fontSize={10} fill="var(--color-coral)">LH</text>
        <text x={300} y={138} fontSize={10} textAnchor="end" fill="var(--color-suave)">dia 28</text>
      </svg>
      <Deslizante rotulo="Dia do ciclo" valor={dia} min={1} max={28} aoMudar={setDia} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Dia {dia}: <strong>{f.nome}</strong>. {f.explica}{' '}
        {fertil ? <strong>Período fértil: uma relação sem proteção pode levar à gravidez (o espermatozoide sobrevive até uns 5 dias).</strong> : ''}{' '}
        Faixa vermelha: menstruação; verde: período fértil. Ciclos reais variam de 21 a 35 dias, e a ovulação muda de dia, por isso "contar dias" falha muito como método para evitar gravidez. Curvas ilustrativas.
      </p>
    </div>
  )
}
