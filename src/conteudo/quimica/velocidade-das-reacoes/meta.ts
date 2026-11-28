import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'velocidade-das-reacoes',
  titulo: 'Velocidade e catalisadores',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Por que a comida dura mais na geladeira?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['reacoes-quimicas', 'energia-nas-reacoes'],
  conexoes: ['exponencial', 'digestao', 'equilibrio-quimico'],
  videoUrl: null,
  fontes: [
    { titulo: 'Reaction rate, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Reaction_rate' },
    { titulo: 'Chemical kinetics, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chemical_kinetics' },
    { titulo: 'Collision theory, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Collision_theory' },
    { titulo: 'Activation energy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Activation_energy' },
    { titulo: 'Arrhenius equation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Arrhenius_equation' },
    { titulo: 'Catalysis, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Catalysis' },
    { titulo: 'Ludwig Wilhelmy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ludwig_Wilhelmy' },
    { titulo: 'Wilhelm Ostwald, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Wilhelm_Ostwald' },
    { titulo: 'Catalytic converter, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Catalytic_converter' },
    { titulo: 'Catalase, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Catalase' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
