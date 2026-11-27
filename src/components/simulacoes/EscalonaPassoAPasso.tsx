import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'

// Escalonamento de um sistema 3×3 em passos fixos. Sistema: x+y+z=6; 2x−y+z=3; x+2y−z=2 (solução 1, 2, 3)
const PASSOS: { texto: string; m: number[][] }[] = [
  { texto: 'Sistema inicial (matriz ampliada: coeficientes e termos independentes).', m: [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]] },
  { texto: 'L2 ← L2 − 2·L1: zera o x da linha 2.', m: [[1, 1, 1, 6], [0, -3, -1, -9], [1, 2, -1, 2]] },
  { texto: 'L3 ← L3 − L1: zera o x da linha 3.', m: [[1, 1, 1, 6], [0, -3, -1, -9], [0, 1, -2, -4]] },
  { texto: 'L3 ← 3·L3 + L2: zera o y da linha 3.', m: [[1, 1, 1, 6], [0, -3, -1, -9], [0, 0, -7, -21]] },
  { texto: 'Agora o sistema é "em escada". Última linha: −7z = −21, logo z = 3. Substituindo para cima: y = 2 e x = 1.', m: [[1, 1, 1, 6], [0, -3, -1, -9], [0, 0, -7, -21]] },
]

export default function EscalonaPassoAPasso() {
  const [p, setP] = useState(0)
  const { texto, m } = PASSOS[p]

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Escalonamento passo a passo</p>
      <div className="mt-3 flex justify-center">
        <div className="rounded-lg border-x-2 border-texto px-3 py-2 font-mono text-sm sm:text-base">
          {m.map((l, i) => (
            <div key={i} className="whitespace-pre">
              {l.slice(0, 3).map((v) => String(v).padStart(3, ' ')).join('  ')}  |{String(l[3]).padStart(4, ' ')}
            </div>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>Passo {p} de {PASSOS.length - 1}.</strong> {texto}
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => setP((v) => Math.max(0, v - 1))} disabled={p === 0} className={botaoSecundario}>Voltar</button>
        <button type="button" onClick={() => setP((v) => Math.min(PASSOS.length - 1, v + 1))} disabled={p === PASSOS.length - 1} className={botaoPrimario}>Próximo passo</button>
      </div>
    </div>
  )
}
