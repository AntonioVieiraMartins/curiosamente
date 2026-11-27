import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'leis-de-newton',
  titulo: 'As leis de Newton',
  area: 'fisica',
  trilha: 'fisica',
  resumo: 'Por que o cinto de segurança salva vidas?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['velocidade-e-aceleracao'],
  conexoes: ['atrito', 'gravitacao'],
  videoUrl: null,
  fontes: [
    { titulo: "Newton's laws of motion, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Newton%27s_laws_of_motion' },
    { titulo: 'Philosophiæ Naturalis Principia Mathematica, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Philosophi%C3%A6_Naturalis_Principia_Mathematica' },
    { titulo: 'Isaac Newton, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Isaac_Newton' },
    { titulo: 'Inertia, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Inertia' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
