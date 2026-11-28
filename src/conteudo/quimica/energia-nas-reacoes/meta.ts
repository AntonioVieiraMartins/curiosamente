import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'energia-nas-reacoes',
  titulo: 'Energia nas reações',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Por que a bolsa de gelo esfria e a de calor esquenta?',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['reacoes-quimicas', 'ligacoes-quimicas'],
  conexoes: ['respiracao-celular', 'combustiveis', 'velocidade-das-reacoes'],
  videoUrl: null,
  fontes: [
    { titulo: 'Thermochemistry, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Thermochemistry' },
    { titulo: 'Enthalpy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Enthalpy' },
    { titulo: 'Exothermic reaction, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Exothermic_reaction' },
    { titulo: 'Endothermic process, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Endothermic_process' },
    { titulo: 'Ice calorimeter, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Ice_calorimeter' },
    { titulo: 'Hess\'s law, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Hess%27s_law' },
    { titulo: 'Bond-dissociation energy, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Bond-dissociation_energy' },
    { titulo: 'Calorie, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Calorie' },
    { titulo: 'Atwater system, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Atwater_system' },
    { titulo: 'Heat pack, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Heat_pack' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
