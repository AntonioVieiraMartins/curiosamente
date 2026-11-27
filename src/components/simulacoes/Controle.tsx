// Controle deslizante simples, usado nas simulações de Física (evita repetir o mesmo trecho)
type Props = {
  rotulo: string
  valor: number
  min: number
  max: number
  passo?: number
  cor?: 'azul' | 'coral' | 'verde' | 'amarelo'
  aoMudar: (v: number) => void
}

export default function Controle({ rotulo, valor, min, max, passo = 1, cor = 'azul', aoMudar }: Props) {
  return (
    <label className="block text-sm font-semibold">
      {rotulo}
      <input
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        onChange={(e) => aoMudar(Number(e.target.value))}
        className="mt-1 w-full accent-[var(--color-azul)]"
        style={{ accentColor: `var(--color-${cor})` }}
      />
    </label>
  )
}

