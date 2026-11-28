import { Caixa, cor } from './pecas'

// A árvore do DNS: a raiz no topo, os TLDs abaixo dela e, abaixo de cada TLD, os domínios
export default function ArvoreDoDns() {
  const nos = [
    { id: 'raiz', x: 170, y: 14, w: 60, texto: '. (raiz)', pai: null, borda: cor.coral },
    { id: 'br', x: 80, y: 74, w: 60, texto: '.br', pai: 'raiz', borda: cor.amarelo },
    { id: 'com', x: 170, y: 74, w: 60, texto: '.com', pai: 'raiz', borda: cor.amarelo },
    { id: 'org', x: 260, y: 74, w: 60, texto: '.org', pai: 'raiz', borda: cor.amarelo },
    { id: 'combr', x: 80, y: 134, w: 80, texto: 'com.br', pai: 'br', borda: cor.azul },
    { id: 'google', x: 170, y: 134, w: 90, texto: 'google.com', pai: 'com', borda: cor.azul },
    { id: 'wiki', x: 270, y: 134, w: 100, texto: 'wikipedia.org', pai: 'org', borda: cor.azul },
    { id: 'exemplo', x: 80, y: 194, w: 110, texto: 'exemplo.com.br', pai: 'combr', borda: cor.verde },
  ]
  const achar = (id: string) => nos.find((n) => n.id === id)!
  return (
    <svg viewBox="0 0 340 248" className="h-auto w-full" role="img" aria-label="Uma árvore de cabeça para baixo. No topo, a raiz. Abaixo dela, os TLDs ponto br, ponto com e ponto org. Abaixo de cada um, domínios como com.br, google.com e wikipedia.org. Abaixo de com.br, o domínio exemplo.com.br.">
      {nos.filter((n) => n.pai).map((n) => {
        const p = achar(n.pai!)
        return <line key={n.id} x1={p.x} y1={p.y + 28} x2={n.x} y2={n.y} stroke={cor.suave} strokeWidth={1.5} />
      })}
      {nos.map((n) => <Caixa key={n.id} x={n.x - n.w / 2} y={n.y} w={n.w} h={28} linhas={[n.texto]} borda={n.borda} />)}
      <text x={170} y={242} fontSize={12} textAnchor="middle" fill={cor.suave}>cada nível sabe quem cuida do nível de baixo</text>
    </svg>
  )
}
