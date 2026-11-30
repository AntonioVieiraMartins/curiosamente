// Pontes entre matérias: pares de cápsulas de áreas diferentes e o que liga uma à outra.
// Aparecem na página Ligações (/ligacoes). Para criar uma ponte nova, acrescente uma linha aqui
// com os dois ids (do índice) e uma frase curta e correta explicando a ligação.

export type Ponte = { a: string; b: string; texto: string }

export const pontes: Ponte[] = [
  // Matemática e Química
  { a: 'logaritmo', b: 'ph', texto: 'O pH é um logaritmo: pH = −log[H⁺]. Cada ponto a menos na escala quer dizer 10 vezes mais íons H⁺.' },
  { a: 'notacao-cientifica', b: 'mol', texto: 'Um mol tem cerca de 6,02 × 10²³ partículas, um número que só cabe escrito em notação científica.' },
  { a: 'razao-e-proporcao', b: 'estequiometria', texto: 'Estequiometria é regra de três: a equação balanceada dá a proporção entre o que reage e o que se forma.' },
  { a: 'sistemas-lineares', b: 'balanceamento', texto: 'Balancear uma equação é resolver um sistema: uma incógnita para cada coeficiente e uma equação para cada elemento.' },
  { a: 'geometria-espacial', b: 'moleculas-e-polaridade', texto: 'O metano tem a forma de um tetraedro, com ângulos de cerca de 109,5° entre as ligações: geometria espacial dentro da molécula.' },
  { a: 'porcentagem', b: 'solucoes-e-concentracao', texto: 'O soro fisiológico a 0,9% tem 0,9 g de sal em cada 100 mL: concentração escrita como porcentagem.' },
  { a: 'exponencial', b: 'quimica-nuclear', texto: 'A cada meia-vida sobra metade do material radioativo: a quantidade cai como uma exponencial.' },

  // Matemática e Biologia
  { a: 'probabilidade', b: 'mendel', texto: 'O 3 : 1 de Mendel é probabilidade: cada filho de dois Aa tem 1/4 de chance de ser aa, como tirar duas caras em duas moedas.' },
  { a: 'probabilidade', b: 'heredogramas', texto: 'O risco de um casal ter um filho com uma doença genética usa a regra do "e" (multiplicar) e a do "ou" (somar).' },
  { a: 'produtos-notaveis', b: 'genetica-de-populacoes', texto: 'Hardy-Weinberg é um produto notável: (p + q)² = p² + 2pq + q² dá a frequência de cada genótipo.' },
  { a: 'exponencial', b: 'populacoes', texto: 'Sem limite, uma população cresce como uma exponencial, como bactérias que dobram. Com limite, a curva vira um S.' },
  { a: 'dispersao-e-normal', b: 'interacao-genica', texto: 'Na herança quantitativa (altura, cor da pele) muitos genes somam efeitos, e o resultado forma uma curva em sino.' },
  { a: 'combinatoria', b: 'dna-e-genes', texto: 'Com 4 bases lidas de três em três dá para formar 4³ = 64 códons, mais do que os 20 aminoácidos.' },
  { a: 'volume', b: 'celula', texto: 'Quando um cubo cresce, o volume aumenta mais depressa que a área. Por isso a célula é pequena: a membrana não daria conta de um interior enorme.' },
  { a: 'notacao-cientifica', b: 'microscopio', texto: 'Uma bactéria mede cerca de 1 micrômetro (10⁻⁶ m) e um vírus, cerca de 100 nanômetros (10⁻⁷ m).' },
  { a: 'fractais-e-pavimentacoes', b: 'respiracao', texto: 'Os brônquios se dividem como um fractal, e isso espreme dezenas de metros quadrados de alvéolos dentro do peito.' },

  // Matemática e Física
  { a: 'funcao-afim', b: 'movimento-uniforme', texto: 'No movimento uniforme, s = s₀ + vt é uma função afim, e a velocidade é a inclinação da reta.' },
  { a: 'funcao-quadratica', b: 'queda-livre', texto: 'Na queda livre, a distância cresce com o quadrado do tempo: h = gt²/2 é uma função quadrática.' },
  { a: 'trigonometria', b: 'lancamentos', texto: 'Num lançamento oblíquo, a velocidade se divide com seno e cosseno: vx = v·cos θ e vy = v·sen θ.' },
  { a: 'vetores', b: 'leis-de-newton', texto: 'Forças são vetores: duas forças de 3 N e 4 N em ângulo reto dão uma resultante de 5 N, não de 7 N.' },
  { a: 'ciclo-trigonometrico', b: 'ondas', texto: 'Uma onda simples é o gráfico de um seno: amplitude, período e frequência são as mesmas ideias do ciclo trigonométrico.' },
  { a: 'logaritmo', b: 'som', texto: 'Decibel é logaritmo: 10 dB a mais quer dizer um som com 10 vezes mais intensidade.' },
  { a: 'derivadas', b: 'velocidade-e-aceleracao', texto: 'Velocidade é a derivada da posição, e aceleração é a derivada da velocidade. Newton inventou o cálculo também para isso.' },
  { a: 'integrais', b: 'trabalho-e-energia', texto: 'O trabalho de uma força que varia é a área sob o gráfico força × deslocamento, ou seja, uma integral.' },
  { a: 'secoes-conicas', b: 'gravitacao', texto: 'Os planetas giram em elipses, uma das seções cônicas, com o Sol num dos focos (1ª lei de Kepler).' },
  { a: 'semelhanca', b: 'luz-e-optica', texto: 'Na câmara escura, objeto e imagem formam triângulos semelhantes: a altura da imagem segue a razão entre as distâncias.' },
  { a: 'notacao-cientifica', b: 'universo', texto: 'Um ano-luz vale cerca de 9,46 × 10¹⁵ metros: sem notação científica, as distâncias do universo não cabem na página.' },

  // Matemática e Computação
  { a: 'sistema-decimal', b: 'binario', texto: 'O binário usa a mesma ideia de posições do sistema decimal, só que com base 2 em vez de 10.' },
  { a: 'potencias', b: 'binario', texto: 'Cada bit a mais dobra as possibilidades: com 8 bits (1 byte) dá para escrever 2⁸ = 256 valores.' },
  { a: 'numeros-primos', b: 'http-https', texto: 'Parte da criptografia da internet, como o RSA, se apoia em um fato: multiplicar dois primos enormes é fácil, mas desfazer a conta é muito difícil.' },
  { a: 'matrizes', b: 'aprendizado-de-maquina', texto: 'Uma foto é uma matriz de números, e as redes neurais passam o tempo fazendo contas com matrizes.' },
  { a: 'regressao', b: 'previsao-com-dados', texto: 'Prever com dados começa traçando a reta que melhor passa pelos pontos: a regressão.' },
  { a: 'logica-e-proposicoes', b: 'html-css-javascript', texto: 'Todo "if" de um programa é uma proposição lógica, montada com E, OU e NÃO.' },
  { a: 'estatistica-basica', b: 'resumindo-dados', texto: 'Média, mediana e moda são as primeiras ferramentas para resumir uma tabela de dados em poucos números.' },

  // Biologia e Química
  { a: 'membrana-e-osmose', b: 'propriedades-coligativas', texto: 'Osmose é uma propriedade coligativa: a água passa para o lado com mais partículas dissolvidas.' },
  { a: 'respiracao-celular', b: 'energia-nas-reacoes', texto: 'A respiração celular é uma "queima" lenta da glicose: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O, uma reação que libera energia.' },
  { a: 'fotossintese', b: 'reacoes-quimicas', texto: 'A fotossíntese é uma reação química movida pela luz: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.' },
  { a: 'digestao', b: 'ph', texto: 'O suco do estômago tem pH entre 1 e 3. No intestino, o bicarbonato do pâncreas neutraliza essa acidez.' },
  { a: 'dna-e-genes', b: 'quimica-da-vida', texto: 'O DNA é um polímero de nucleotídeos, e as duas fitas ficam presas por ligações de hidrogênio.' },
  { a: 'quimica-da-vida', b: 'velocidade-das-reacoes', texto: 'Enzimas são catalisadores: aceleram as reações do corpo sem serem gastas.' },
  { a: 'efeito-estufa', b: 'combustiveis', texto: 'Queimar petróleo, gás e carvão devolve ao ar, como CO₂, um carbono que estava guardado havia milhões de anos.' },
  { a: 'ciclos-da-natureza', b: 'quimica-ambiental', texto: 'Bactérias transformam o N₂ do ar em amônia e nitrato. Adubo nitrogenado em excesso vai parar nos rios e polui a água.' },

  // Biologia e Física
  { a: 'ossos-e-musculos', b: 'estatica-e-alavancas', texto: 'O antebraço é uma alavanca: o bíceps puxa perto do cotovelo e por isso faz uma força bem maior que o peso na mão.' },
  { a: 'circulacao', b: 'pressao-e-empuxo', texto: 'A pressão "12 por 8" quer dizer 12 e 8 centímetros de mercúrio, a mesma unidade do barômetro.' },
  { a: 'sistema-nervoso', b: 'circuitos-eletricos', texto: 'O impulso nervoso é elétrico: em repouso, a membrana do neurônio fica com cerca de −70 milivolts.' },
  { a: 'microscopio', b: 'luz-e-optica', texto: 'O microscópio usa duas lentes convergentes, a objetiva e a ocular, e os aumentos delas se multiplicam.' },
  { a: 'fotossintese', b: 'cores', texto: 'As folhas são verdes porque a clorofila absorve sobretudo o azul e o vermelho e reflete o verde.' },

  // Química e Física
  { a: 'quimica-nuclear', b: 'radioatividade', texto: 'O mesmo fenômeno visto de dois lados: a química olha em que elemento o núcleo vira; a física, a energia liberada e a meia-vida.' },
  { a: 'modelos-atomicos', b: 'fisica-quantica', texto: 'No modelo de Bohr o elétron só pode ter certas energias. Ao pular de uma para outra, ele emite luz de uma cor fixa.' },
  { a: 'estados-da-materia', b: 'temperatura-e-calor', texto: 'Enquanto o gelo derrete, ele recebe calor e a temperatura não sobe: é o calor latente.' },
  { a: 'oxirreducao-e-pilhas', b: 'circuitos-eletricos', texto: 'Numa pilha, um metal perde elétrons e o outro ganha. A corrente do circuito vem dessa reação química.' },
  { a: 'ligacoes-quimicas', b: 'eletricidade-estatica', texto: 'A ligação iônica é atração elétrica: a mesma lei de Coulomb que prende o balão no cabelo segura o Na⁺ junto do Cl⁻.' },
  { a: 'gases', b: 'termodinamica', texto: 'Num motor, o gás aquecido dentro do cilindro aumenta de pressão e empurra o pistão: as leis dos gases viram trabalho.' },

  // Computação com Biologia, Química e Física
  { a: 'binario', b: 'dna-e-genes', texto: 'O DNA guarda informação num código de 4 letras, e o computador, num de 2. Cada base do DNA vale 2 bits.' },
  { a: 'aprendizado-de-maquina', b: 'sistema-nervoso', texto: 'As redes neurais artificiais foram inspiradas, de longe, nos neurônios: cada unidade soma sinais e "dispara" se passar de um limite.' },
  { a: 'banco-de-dados', b: 'biotecnologia', texto: 'Genomas sequenciados viram bilhões de letras guardadas em bancos de dados públicos, como o GenBank.' },
  { a: 'hardware', b: 'tabela-periodica', texto: 'Os chips são de silício, do grupo 14, com pitadas de boro ou fósforo para controlar como a corrente passa.' },
  { a: 'hardware', b: 'oxirreducao-e-pilhas', texto: 'A bateria do celular é de íons de lítio: uma oxirredução que libera energia ao descarregar e se desfaz ao recarregar.' },
  { a: 'binario', b: 'circuitos-eletricos', texto: 'Dentro do chip, 0 e 1 são tensões elétricas: cada transistor funciona como uma chave desligada ou ligada.' },
  { a: 'como-a-internet-funciona', b: 'luz-e-optica', texto: 'Os cabos submarinos da internet são fibras ópticas: a luz fica presa no vidro por reflexão total.' },
  { a: 'como-a-internet-funciona', b: 'ondas', texto: 'O Wi-Fi é uma onda eletromagnética de 2,4 ou 5 GHz, parente da luz, só que invisível.' },
]
