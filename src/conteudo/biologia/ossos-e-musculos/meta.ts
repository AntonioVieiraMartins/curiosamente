import type { MetaCapsula } from '../../tipos'

const meta: MetaCapsula = {
  id: 'ossos-e-musculos',
  titulo: 'Ossos e músculos',
  area: 'biologia',
  trilha: 'biologia',
  resumo: 'Um esqueleto vivo, que se refaz e se move por alavancas.',
  duracaoMin: 55,
  xp: 100,
  prerequisitos: ['celula', 'respiracao-celular'],
  conexoes: ['sistema-nervoso', 'respiracao-celular', 'celula'],
  videoUrl: null,
  fontes: [
    { titulo: 'Human skeleton, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Human_skeleton' },
    { titulo: 'Bone, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Bone' },
    { titulo: 'Bone remodeling, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Bone_remodeling' },
    { titulo: 'Vertebral column, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Vertebral_column' },
    { titulo: 'Joint, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Joint' },
    { titulo: 'Skeletal muscle, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Skeletal_muscle' },
    { titulo: 'Sliding filament theory, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Sliding_filament_theory' },
    { titulo: 'Andreas Vesalius, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Andreas_Vesalius' },
    { titulo: 'Wilhelm Röntgen, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Wilhelm_R%C3%B6ntgen' },
    { titulo: 'Giovanni Alfonso Borelli, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Giovanni_Alfonso_Borelli' },
    { titulo: 'Osteoporosis, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Osteoporosis' },
    { titulo: 'Delayed onset muscle soreness, Wikipedia em inglês', url: 'https://en.wikipedia.org/wiki/Delayed_onset_muscle_soreness' },
    { titulo: 'Base Nacional Comum Curricular (BNCC), Ciências da Natureza', url: 'http://basenacionalcomum.mec.gov.br/abase/#fundamental/ciencias-da-natureza' },
  ],
}

export default meta
