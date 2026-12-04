/* =====================================================================
   RECEITAS DO CALENDÁRIO — uma entrada por dia (1 a 24).
   Campos: nome, descricao, foto, rendimento, forno, tempo,
           ingredientes (lista ou grupos {grupo, itens}),
           preparo (lista ou etapas {titulo, texto:[parágrafos]}),
           dica, video (link do Reel)
   ===================================================================== */
window.RECEITAS = {
  1: {
    nome: "Bacalhau cremoso com massa folhada",
    descricao: "Hoje o calendário abre com um prato que é a cara do Natal: bacalhau cremoso coberto por uma massa folhada dourada e crocante.",
    foto: "fotos/dia-01-bacalhau.jpg",
    rendimento: "4 a 6 porções",
    forno: "200 °C",
    tempo: "30 a 40 min de forno",
    video: "https://www.instagram.com/reel/DgaN28-MfBA/",
    ingredientes: [
      {grupo: "Bacalhau", itens: [
        "400 g de bacalhau dessalgado",
        "500 ml de leite integral",
        "3 ramos de tomilho fresco"
      ]},
      {grupo: "Creme branco", itens: [
        "30 g de manteiga",
        "30 g de farinha de trigo",
        "Leite reservado do cozimento do bacalhau",
        "200 g de creme de leite"
      ]},
      {grupo: "Brandade", itens: [
        "2 batatas médias",
        "1 cebola média picada",
        "1 alho-poró fatiado",
        "2 colheres (sopa) de azeite",
        "Raspas de 1 limão-siciliano",
        "Folhas de tomilho fresco a gosto",
        "Sal a gosto"
      ]},
      {grupo: "Montagem e finalização", itens: [
        "300 g de massa folhada",
        "1 colher (sopa) de manteiga derretida"
      ]}
    ],
    preparo: [
      {titulo: "Preparo do bacalhau", texto: [
        "Em uma panela, coloque o bacalhau dessalgado, o leite e os ramos de tomilho. Cozinhe em fogo baixo até que o bacalhau esteja bem macio.",
        "Retire o bacalhau, reserve o leite do cozimento e desfie o peixe em lascas, retirando possíveis espinhas."
      ]},
      {titulo: "Preparo das batatas", texto: [
        "Descasque as batatas, corte em cubos e cozinhe em água até ficarem bem macias. Escorra, amasse e reserve."
      ]},
      {titulo: "Preparo do creme branco", texto: [
        "Em outra panela, derreta a manteiga, adicione a farinha de trigo e mexa por aproximadamente 2 minutos, formando um roux.",
        "Adicione aos poucos o leite reservado do cozimento do bacalhau, mexendo constantemente com um fouet para evitar a formação de grumos. Se necessário, acrescente mais leite.",
        "Cozinhe até obter um creme liso e homogêneo. Acrescente o creme de leite e misture bem."
      ]},
      {titulo: "Preparo da brandade", texto: [
        "Em uma frigideira ampla, aqueça o azeite e refogue a cebola e o alho-poró até ficarem macios.",
        "Acrescente o bacalhau desfiado e incorpore, aos poucos, as batatas amassadas.",
        "Adicione gradualmente o creme branco, misturando até obter uma brandade cremosa, mas com consistência suficiente para sustentar a cobertura de massa folhada.",
        "Ajuste o sal, se necessário, e finalize com as raspas de limão-siciliano e as folhas de tomilho fresco.",
        "Transfira para uma travessa e leve à geladeira até esfriar."
      ]},
      {titulo: "Montagem e finalização", texto: [
        "Corte a massa folhada em tiras de aproximadamente 2,5 cm e distribua sobre a travessa, formando uma trama entrelaçada de maneira orgânica e rústica.",
        "Pincele a massa com manteiga derretida e leve ao forno preaquecido a 200 °C por 30 a 40 minutos, até que a massa esteja crescida, dourada e crocante e o recheio esteja quente.",
        "Deixe descansar por 5 a 10 minutos antes de servir."
      ]}
    ]
  },
  2: {
    nome: "Steak tartare",
    descricao: "Pra primeira entrada do nosso calendário, trouxe uma receita que eu faço todo ano lá em Prudente na ceia de Natal.",
    foto: "fotos/dia-02-tartare.jpg",
    video: "https://www.instagram.com/p/DgczVWysOjv/",
    ingredientes: [
      {grupo: "Steak tartare", itens: [
        "300 g de filé-mignon",
        "1/2 cebola roxa picada",
        "1 colher (sopa) de alcaparras picadas",
        "2 colheres (sopa) de picles picados",
        "1 colher (sopa) de mostarda Dijon",
        "1 colher (sopa) de molho inglês",
        "2 colheres (sopa) de azeite",
        "Molho de pimenta a gosto",
        "Pimenta-do-reino a gosto",
        "Sal a gosto"
      ]},
      {grupo: "Base e finalização", itens: [
        "200 g de massa de pastel",
        "15 ovos de codorna",
        "Cebolete a gosto",
        "Óleo pra fritar",
        "Azeite pra fritar os ovos"
      ]}
    ],
    preparo: [
      "Limpa o filé-mignon, tirando as membranas e a gordura. Pica na ponta da faca, em cubinhos bem pequenos.",
      "Num bowl, junta a carne com a cebola, as alcaparras e o picles. Tempera com a mostarda, pimenta-do-reino, azeite, molho inglês, molho de pimenta e sal. Mistura delicado e deixa na geladeira até montar.",
      "Corta a massa de pastel em retângulos pequenos e frita em óleo a uns 170 °C até ficar dourada e crocante. Escorre no papel-toalha.",
      "Frita os ovos de codorna num fio de azeite até a clara e a gema firmarem.",
      "Pra montar, coloca o steak tartare em cima da massinha crocante, um ovinho por cima e finaliza com cebolete picada."
    ],
    dica: "Usa uma carne fresca, de qualidade e de procedência confiável. E monta só na hora de servir, pra carne não ficar fora da geladeira e pra massa continuar crocante."
  },
  3: {
    nome: "Batata gratinada",
    descricao: "Pro primeiro acompanhamento do nosso calendário, trouxe uma receita que não pode faltar na ceia.",
    foto: "fotos/dia-03-batata.jpg",
    video: "https://www.instagram.com/p/DgfXd5bB5R5/",
    forno: "180 °C",
    tempo: "mais ou menos 1 hora",
    ingredientes: [
      {grupo: "Batatas", itens: [
        "4 batatas Asterix médias a grandes"
      ]},
      {grupo: "Cebola caramelizada com bacon", itens: [
        "200 g de bacon em cubinhos",
        "2 cebolas grandes fatiadas"
      ]},
      {grupo: "Creme de queijo", itens: [
        "30 g de manteiga",
        "30 g de farinha de trigo",
        "300 ml de creme de leite fresco",
        "300 ml de leite integral",
        "150 g de queijo Canastra ralado",
        "80 g de parmesão ralado",
        "Noz-moscada a gosto",
        "Pimenta-do-reino a gosto",
        "Sal a gosto"
      ]},
      {grupo: "Finalização", itens: [
        "50 g de queijo Canastra ralado",
        "50 g de parmesão ralado"
      ]}
    ],
    preparo: [
      "Frita o bacon até dourar e ficar crocante. Tira e reserva, deixando a gordura na frigideira.",
      "Na mesma frigideira, carameliza as cebolas em fogo médio pra baixo até dourarem bem. Volta o bacon, mistura e reserva.",
      "Corta as batatas Asterix em lâminas fininhas, de 2 a 3 mm.",
      "Derrete a manteiga, junta a farinha e mexe por 2 minutinhos. Vai colocando o leite e o creme de leite aos poucos, mexendo sempre, até ficar liso. Junta o Canastra e o parmesão até derreter e tempera com sal, pimenta e noz-moscada.",
      "Numa frigideira que pode ir pro forno, intercala as lâminas de batata crua com metade do creme, coloca a cebola com bacon, cobre com o resto do creme e finaliza com os queijos ralados.",
      "Forno a 180 °C por 40 a 50 minutos, até a batata ficar macia e dourar por cima. Espera 5 minutinhos e serve."
    ]
  },
  4: {
    nome: "Panna cotta de\nfrutas vermelhas",
    descricao: "Pra primeira sobremesa do nosso calendário, uma panna cotta cremosa com calda de frutas vermelhas que deixa a mesa da ceia linda.",
    foto: "fotos/dia-04-pannacotta.jpg",
    ingredientes: [
      {grupo: "Panna cotta", itens: [
        "4 colheres (sopa) de água",
        "5 g de gelatina em pó sem sabor",
        "2 xícaras de creme de leite fresco (480 ml)",
        "1/3 de xícara de açúcar",
        "1 colher de extrato de baunilha"
      ]},
      {grupo: "Calda de frutas vermelhas", itens: [
        "200 g de frutas vermelhas (morango, mirtilo e framboesa)",
        "1/2 xícara de açúcar",
        "Suco de 1 limão"
      ]}
    ],
    preparo: [
      {titulo: "Panna cotta", texto: [
        "Hidrata a gelatina na água e leva pro micro-ondas por alguns segundos, até dissolver.",
        "Numa panela, junta o creme de leite fresco, o açúcar e a baunilha. Leva em fogo baixo, mexendo até dissolver o açúcar, sem deixar ferver.",
        "Desliga o fogo, junta a gelatina hidratada e mistura bem.",
        "Distribui nos potinhos e leva pra geladeira de um dia pro outro."
      ]},
      {titulo: "Calda", texto: [
        "Numa panela, coloca as frutas, o açúcar e o suco de limão.",
        "Cozinha em fogo baixo, mexendo de vez em quando, até as frutas ficarem macias e a calda encorpar.",
        "Bate só um pouquinho com o mixer, deixando uns pedacinhos de fruta. Deixa esfriar completamente."
      ]},
      {titulo: "Montagem", texto: [
        "Com a panna cotta firme, coloca a calda fria por cima e volta pra geladeira até servir."
      ]}
    ],
    dica: "Respeita a quantidade de gelatina, que é o que deixa ela firme mas bem cremosa. Pode trocar o creme de leite fresco pelo de caixinha que dá certo também."
  },
};
