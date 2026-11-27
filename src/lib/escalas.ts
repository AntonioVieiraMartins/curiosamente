// Ordens de grandeza usadas nas simulações de notação científica (valores aproximados, em metros)
export type Objeto = { nome: string; metros: number }

export const objetos: Objeto[] = [
  { nome: 'Próton', metros: 1e-15 },
  { nome: 'Átomo de hidrogênio', metros: 1e-10 },
  { nome: 'Coronavírus', metros: 1e-7 },
  { nome: 'Bactéria', metros: 2e-6 },
  { nome: 'Glóbulo vermelho', metros: 7e-6 },
  { nome: 'Grão de areia', metros: 5e-4 },
  { nome: 'Formiga', metros: 5e-3 },
  { nome: 'Pessoa', metros: 1.7 },
  { nome: 'Monte Everest (altura)', metros: 8.8e3 },
  { nome: 'Terra (diâmetro)', metros: 1.27e7 },
  { nome: 'Sol (diâmetro)', metros: 1.39e9 },
  { nome: 'Distância Terra–Sol', metros: 1.5e11 },
  { nome: 'Distância até Próxima Centauri', metros: 4.0e16 },
  { nome: 'Via Láctea (diâmetro)', metros: 9.5e20 },
  { nome: 'Universo observável (diâmetro)', metros: 8.8e26 },
]

const sobrescrito: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }

// 4,0 × 10¹⁶
export function cientifica(v: number, casas = 2): string {
  const [m, e] = v.toExponential(casas).split('e')
  const mantissa = Number(m).toLocaleString('pt-BR', { maximumFractionDigits: casas })
  const exp = String(Number(e)).split('').map((c) => sobrescrito[c] ?? c).join('')
  return `${mantissa} × 10${exp}`
}

export const expoente = (v: number) => Math.floor(Math.log10(v))
