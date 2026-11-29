import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'equilibrio-ionico',
  titulo: 'Equilíbrio iônico',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Por que alguns sais deixam a água ácida e outros a deixam básica?',
  duracaoMin: 65,
  xp: 100,
  prerequisitos: ['equilibrio-quimico', 'ph', 'funcoes-inorganicas'],
  conexoes: ['equilibrio-quimico', 'ph', 'funcoes-inorganicas', 'solucoes-e-concentracao', 'logaritmo'],
  videoUrl: null,
  fontes: [
    { titulo: 'Acid dissociation constant (Ka e pKa), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Acid_dissociation_constant' },
    { titulo: "Ostwald's dilution law, Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Ostwald%27s_dilution_law' },
    { titulo: 'Svante Arrhenius (a tese sobre os íons), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Svante_Arrhenius' },
    { titulo: 'Wilhelm Ostwald, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Wilhelm_Ostwald' },
    { titulo: 'Salt (chemistry) e hidrólise, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Salt_(chemistry)' },
    { titulo: 'Henderson–Hasselbalch equation, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Henderson%E2%80%93Hasselbalch_equation' },
    { titulo: 'Buffer solution, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Buffer_solution' },
    { titulo: 'Common-ion effect, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Common-ion_effect' },
    { titulo: 'Solubility equilibrium (Kps), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Solubility_equilibrium' },
    { titulo: 'Barium sulfate (contraste em raio X), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Barium_sulfate' },
    { titulo: 'Kidney stone disease (oxalato de cálcio), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Kidney_stone_disease' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
