import { Caixa, cor, Seta } from './pecas'

// O caminho de massa para massa: sempre passando pelo mol
export default function CaminhoDaEstequiometria() {
  const caixas = ['gramas de A', 'mol de A', 'mol de B', 'gramas de B']
  const passos = ['÷ massa molar de A', '× proporção da equação', '× massa molar de B']
  return (
    <svg viewBox="0 0 300 262" className="h-auto w-full" role="img" aria-label="Quatro caixas em fila: gramas de A, mol de A, mol de B e gramas de B. Entre elas: dividir pela massa molar de A, multiplicar pela proporção da equação e multiplicar pela massa molar de B.">
      {caixas.map((c, i) => (
        <g key={c}>
          <Caixa x={20} y={8 + i * 68} w={130} h={36} linhas={[c]} borda={i === 0 || i === 3 ? cor.amarelo : cor.azul} />
          {i < 3 && (
            <>
              <Seta x1={85} y1={44 + i * 68} x2={85} y2={76 + i * 68} c={cor.suave} />
              <text x={96} y={64 + i * 68} fontSize={12} fill={cor.texto}>{passos[i]}</text>
            </>
          )}
        </g>
      ))}
    </svg>
  )
}
