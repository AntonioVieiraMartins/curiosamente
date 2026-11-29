import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'isomeria',
  titulo: 'Isomeria',
  area: 'quimica',
  trilha: 'quimica',
  resumo: 'Duas moléculas com os mesmos átomos e efeitos diferentes no corpo.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['quimica-do-carbono', 'funcoes-organicas'],
  conexoes: ['quimica-do-carbono', 'funcoes-organicas', 'reacoes-organicas', 'quimica-da-vida', 'simetria'],
  videoUrl: null,
  fontes: [
    { titulo: 'Isomer (plana e espacial; Berzelius, Wöhler e Liebig), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Isomer' },
    { titulo: 'Cis–trans isomerism, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Cis%E2%80%93trans_isomerism' },
    { titulo: 'Chirality (chemistry), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Chirality_(chemistry)' },
    { titulo: 'Louis Pasteur (cristais do ácido tartárico), Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Louis_Pasteur' },
    { titulo: "Jacobus Henricus van 't Hoff (carbono tetraédrico), Wikipedia em inglês", url: 'https://en.wikipedia.org/wiki/Jacobus_Henricus_van_%27t_Hoff' },
    { titulo: 'Thalidomide, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Thalidomide' },
    { titulo: 'Carvone, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Carvone' },
    { titulo: 'Limonene, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Limonene' },
    { titulo: 'Keto–enol tautomerism, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Keto%E2%80%93enol_tautomerism' },
    { titulo: 'Trans fat, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Trans_fat' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#medio/ciencias-da-natureza-e-suas-tecnologias' },
  ],
}

export default meta
