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
    forno: "200 °C",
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
        "Pincele a massa com manteiga derretida e leve ao forno preaquecido a 200 °C por 30 a 40 minutos, até que a massa esteja crescida, dourada e crocante e o recheio esteja quente.",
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
      "Corta a massa de pastel em retângulos pequenos e frita em óleo a uns 170 °C até ficar dourada e crocante. Escorre no papel-toalha.",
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
    forno: "180 °C",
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
      "Forno a 180 °C por 40 a 50 minutos, até a batata ficar macia e dourar por cima. Espera 5 minutinhos e serve."
    ]
  },
  4: {
    nome: "Panna cotta de\nfrutas vermelhas",
    descricao: "Pra primeira sobremesa do nosso calendário, uma panna cotta cremosa com calda de frutas vermelhas que deixa a mesa da ceia linda.",
    foto: "fotos/dia-04-pannacotta.jpg",
    video: "https://www.instagram.com/reel/Dginu-_htOB/",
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
  5: {
    nome: "Arroz árabe",
    descricao: "O arroz pra quem não gosta de uva-passa na ceia de Natal: arroz árabe com cabelo de anjo, vinho branco e amêndoas tostadas.",
    foto: "fotos/dia-05-arroz.jpg",
    video: "https://www.instagram.com/reel/DglMduNB1Lx/",
    rendimento: "6 a 8 porções",
    tempo: "35 minutos",
    ingredientes: [
      {grupo: "Arroz", itens: [
        "2 xícaras de arroz branco cru",
        "100 g de macarrão cabelo de anjo",
        "3 colheres (sopa) de azeite",
        "1 cebola pequena picada",
        "150 ml de vinho branco seco",
        "1 litro de água quente, mais ou menos",
        "Sal a gosto"
      ]},
      {grupo: "Finalização", itens: [
        "100 g de amêndoas laminadas tostadas",
        "Cheiro-verde fresco picado a gosto"
      ]}
    ],
    preparo: [
      "Quebra o cabelo de anjo com as mãos, grosseiramente mesmo. Numa frigideira ampla, aquece o azeite e tosta o macarrão, mexendo sempre em fogo médio, até ficar bem castanho. Cuidado pra não queimar. Essa parte é o que dá sabor e cor pro arroz.",
      "Na mesma frigideira, sem tirar o cabelo de anjo, refoga a cebola até ficar translúcida. Junta o arroz cru e refoga por uns 2 minutinhos, pra tostar levemente os grãos.",
      "Coloca o vinho branco seco e deixa reduzir quase tudo, mexendo delicado.",
      "Junta a água quente e ajusta o sal. Usa um pouquinho mais de água que o normal, porque além do arroz, o macarrão também precisa cozinhar. Cozinha em fogo baixo, com a frigideira meio tampada, por 15 a 20 minutos, até secar e o arroz ficar macio. Desliga, deixa descansar 5 minutos e solta com o garfo.",
      "Finaliza com cheiro-verde fresco e bastante amêndoa laminada tostada por cima."
    ]
  },
  6: {
    nome: "Cupim defumado",
    descricao: "Bora de churrasco? Macio, extremamente suculento e com uma crosta cheia de sabor.",
    foto: "fotos/dia-06-cupim.jpg",
    video: "https://www.instagram.com/reel/DgnxTfxMjHc/",
    ingredientes: [
      {grupo: "Cupim", itens: [
        "1 peça de cupim com bastante gordura entremeada",
        "Molho de ostra pra besuntar",
        "Dry rub bovino ou o tempero caseiro aqui de baixo",
        "Lenha frutífera da sua preferência",
        "Papel-alumínio grosso"
      ]},
      {grupo: "Dry rub caseiro", itens: [
        "3 colheres (sopa) de sal de parrilla",
        "1 colher (sopa) de pimenta-do-reino moída grossa",
        "1 colher (sopa) de alho em pó"
      ], nota: "Mistura tudo. Diferente dos americanos, eu prefiro usar menos pimenta-do-reino."}
    ],
    preparo: [
      "Escolhe um cupim com bastante gordura entremeada e tira só o excesso de gordura de fora, se precisar.",
      "Besunta toda a peça com molho de ostra, que vai ser a cola do tempero e ainda dá sabor e umami.",
      "Aplica o dry rub por toda a superfície.",
      "Deixa o defumador entre 140 °C e 150 °C, com a lenha frutífera que você gosta.",
      "Defuma por umas 3 horas, até formar aquela crosta escura e bonita, o bark.",
      "Embrulha em papel-alumínio grosso, com várias camadas pra gordura não vazar.",
      "Volta pro defumador na mesma temperatura, até chegar em uns 94 °C por dentro e ficar macio quando você enfia a sonda.",
      "Tira e deixa descansar por pelo menos 30 minutos, ainda embrulhado.",
      "Desembrulha, fatia e finaliza com a própria gordura e os sucos que ficaram no papel."
    ],
    dica: "A temperatura interna é uma referência, mas o que manda mesmo é a carne estar macia quando você enfia a sonda. Eu gosto do cupim bem macio e suculento, mas ainda com estrutura pra fatiar. Na defumação, o tempo é referência, não regra: cada peça se comporta de um jeito."
  },
  7: {
    nome: "Focaccia",
    descricao: "Até pra quem nunca fez pão, vai amar essa receita de Natal.",
    foto: "fotos/dia-07-focaccia-v2.jpg",
    video: "https://www.instagram.com/reel/DgqWGvehwVa/",
    forno: "220 °C",
    ingredientes: [
      {grupo: "Massa", itens: [
        "400 ml de água morna",
        "4 g de fermento biológico seco instantâneo",
        "7 g de sal",
        "10 g de açúcar",
        "15 ml de azeite",
        "500 g de farinha de trigo",
        "Azeite pra untar e finalizar"
      ]},
      {grupo: "Cobertura 1", itens: [
        "Tomate-cereja",
        "Queijo parmesão",
        "Alecrim",
        "Azeite"
      ]},
      {grupo: "Cobertura 2", itens: [
        "Cebola caramelizada",
        "Queijo gorgonzola",
        "Azeite"
      ]}
    ],
    preparo: [
      {titulo: "Massa", texto: [
        "Numa tigela, mistura a água morna, o fermento, o sal, o açúcar e o azeite.",
        "Vai colocando a farinha aos poucos até incorporar tudo. Cobre e deixa descansar 10 minutos.",
        "Com as mãos molhadas, puxa as pontas da massa e dobra pro centro, girando a tigela. Faz umas 6 a 8 dobras por rodada.",
        "Repete até completar 3 rodadas, com 15 minutos de descanso entre elas, sempre com a massa coberta."
      ]},
      {titulo: "Opção 1: pra assar no mesmo dia", texto: [
        "Passa a massa pra uma assadeira bem untada com azeite, espalha delicado, cobre e deixa descansar por mais ou menos 1 hora, até crescer e ficar aerada."
      ]},
      {titulo: "Opção 2: pra assar no dia seguinte", texto: [
        "Depois das dobras, rega com azeite, cobre e leva pra geladeira por umas 12 horas. No dia seguinte, passa pra assadeira untada e deixa descansar em temperatura ambiente por pelo menos 1 hora, até crescer."
      ]},
      {titulo: "Montagem", texto: [
        "Rega com azeite e aperta delicado com a ponta dos dedos, fazendo as cavidades da focaccia.",
        "Coloca a cobertura que você quiser.",
        "Forno a 220 °C por 25 a 30 minutos, até ficar bem dourada.",
        "Tira da assadeira e deixa amornar numa grade."
      ]}
    ],
    dica: "Essa massa tem 80% de hidratação, por isso ela é pegajosa mesmo. Não coloca mais farinha nas dobras, só molha as mãos que facilita. E usa a criatividade nas coberturas: com a mesma massa você faz várias combinações diferentes."
  },
  8: {
    nome: "Salada de burrata",
    descricao: "A salada que todo mundo me pede pra fazer na ceia de Natal, fica deliciosa: salada de burrata com pêssegos grelhados, presunto cru e pistache.",
    foto: "fotos/dia-08-salada.jpg",
    video: "https://www.instagram.com/p/Dgs62tMs-vo/",
    ingredientes: [
      {grupo: "Salada", itens: [
        "2 burratas",
        "3 pêssegos firmes",
        "100 g de presunto cru",
        "50 g de pistache sem casca",
        "Rúcula ou mix de folhas",
        "Azeite de oliva extravirgem",
        "Flor de sal",
        "Pimenta-do-reino"
      ]},
      {grupo: "Molho", itens: [
        "3 colheres (sopa) de azeite",
        "1 colher (sopa) de vinagre balsâmico",
        "1 colher (chá) de mel",
        "Sal e pimenta-do-reino a gosto"
      ]}
    ],
    preparo: [
      "Corta os pêssegos em gomos, tira o caroço e pincela com azeite.",
      "Leva pra grelha bem quente até dourar dos dois lados, sem deixar perder a firmeza.",
      "Pica o pistache grosseiramente.",
      "Mistura os ingredientes do molho até emulsionar.",
      "Numa travessa, coloca as folhas, acomoda as burratas, os pêssegos grelhados e as fatias de presunto cru.",
      "Finaliza com o pistache, o molho, a flor de sal e a pimenta-do-reino."
    ],
    dica: "Escolhe pêssegos maduros, mas ainda firmes. E a grelha tem que estar bem quente pra caramelizar o açúcar natural da fruta sem cozinhar demais a polpa."
  },
  9: {
    nome: "Torta folhada\nde pêra",
    descricao: "Entrada pra ceia de Natal com apenas 4 ingredientes, olha como é fácil! Torta folhada de pêra, gorgonzola e mel.",
    foto: "fotos/dia-09-torta.jpg",
    video: "https://www.instagram.com/p/DgvekJjME4s/",
    rendimento: "6 a 8 porções",
    tempo: "35 minutos",
    ingredientes: [
      "300 g de massa folhada laminada",
      "2 peras maduras, mas firmes",
      "150 g de queijo gorgonzola",
      "2 colheres (sopa) de mel"
    ],
    preparo: [
      "Corta as peras ao meio, tira as sementes e fatia fininho, com a casca mesmo.",
      "Abre a massa numa assadeira com papel-manteiga e distribui as fatias de pera, uma por cima da outra, deixando 2 cm de borda livre.",
      "Dobra as bordas pra dentro, formando uma moldurinha, e esfarela o gorgonzola por cima.",
      "Assa até ficar bem dourada e crocante: forno a 200\u00a0°C por 25 a 30 minutos ou air fryer a 180\u00a0°C por 15 a 20 minutos.",
      "Finaliza com fios de mel e serve ainda quente."
    ]
  },
  10: {
    nome: "Maminha recheada com\nfarofa de linguiça",
    descricao: "Fim de ano chama churrasco, e claro, tudo Maturatta. Afinal, Maturatta é churrasco e ponto.",
    foto: "fotos/dia-10-maminha.jpg",
    video: "https://www.instagram.com/p/DgyEgIWMuiO/",
    rendimento: "6 a 8 porções",
    ingredientes: [
      {grupo: "Maminha", itens: [
        "1 peça de maminha Maturatta",
        "Sal a gosto",
        "Palitos de espetinho pra fechar a carne"
      ]},
      {grupo: "Farofa de linguiça", itens: [
        "300 g de linguiça Maturatta",
        "2 colheres (sopa) de manteiga",
        "1 cebola picada",
        "3 dentes de alho picados",
        "100 ml de vinho branco seco",
        "150 g de farinha de mandioca",
        "2 colheres (sopa) de alho frito",
        "Cheiro-verde a gosto",
        "Sal e pimenta-do-reino a gosto"
      ]}
    ],
    preparo: [
      "Corta a linguiça em cubinhos, com a pele mesmo. Derrete a manteiga numa frigideira e doura bem a linguiça.",
      "Junta a cebola e o alho e refoga. Coloca o vinho branco e deixa reduzir, raspando o fundo pra incorporar todo o sabor do refogado.",
      "Junta a farinha de mandioca e mistura bem. Tempera com sal, pimenta, cheiro-verde e alho frito. Reserva e deixa esfriar.",
      "Com uma faca afiada, abre um bolso no centro da maminha, sem furar as laterais.",
      "Recheia com a farofa de linguiça e fecha a abertura com os palitos.",
      "Tempera com sal e leva pra churrasqueira, em brasa moderada pra baixa, pra assar devagar.",
      "Doura bem a capa de gordura, vira e doura do outro lado. Continua assando até o centro do recheio chegar em 74\u00a0°C.",
      "Tira da churrasqueira, deixa descansar uns minutinhos, tira os palitos, fatia e serve."
    ],
    dica: "O segredo é assar a maminha devagar, pro calor chegar no centro sem queimar por fora. E durante o preparo, a farofa absorve parte dos sucos da carne e fica ainda mais úmida e saborosa."
  },
  11: {
    nome: "Torta de limão",
    subtitulo: "A sobremesa que é a favorita da ceia de Natal",
    descricao: "Uma receita especial da minha mãe, com uma camada de ganache de chocolate branco que equilibra perfeitamente a acidez do limão. E o melhor, não precisa ir ao forno.",
    foto: "fotos/dia-11-torta-limao-v2.jpg",
    video: "https://www.instagram.com/p/Dg0oGmUsRv_/",
    ingredientes: [
      {grupo: "Base", itens: [
        "200 g de bolacha maisena",
        "100 g de manteiga sem sal derretida"
      ]},
      {grupo: "Ganache de chocolate branco", itens: [
        "200 g de chocolate branco",
        "100 g de creme de leite"
      ]},
      {grupo: "Mousse de limão", itens: [
        "1 lata de leite condensado (395 g)",
        "1 caixinha de creme de leite (200 g)",
        "100 ml de suco de limão-taiti"
      ]},
      {grupo: "Finalização", itens: [
        "Raspas de limão a gosto"
      ]}
    ],
    preparo: [
      {titulo: "Base", texto: [
        "Tritura a bolacha até virar uma farofa fina, junta a manteiga derretida até ficar com textura de areia úmida.",
        "Forra o fundo e as laterais de uma forma de fundo removível, apertando bem pra compactar. Leva pra geladeira enquanto faz a ganache."
      ]},
      {titulo: "Ganache", texto: [
        "Derrete o chocolate branco no micro-ondas, de 30 em 30 segundos, mexendo entre cada intervalo. Junta o creme de leite até ficar lisa e homogênea.",
        "Espalha sobre a base e volta pra geladeira até firmar."
      ]},
      {titulo: "Mousse", texto: [
        "Bate no liquidificador o leite condensado, o creme de leite e o suco de limão até ficar um creme homogêneo.",
        "Espalha sobre a ganache já firme e leva pra geladeira por pelo menos 4 horas, de preferência de um dia pro outro.",
        "Desenforma e finaliza com raspas de limão."
      ]}
    ],
    dica: "Não precisa colocar gelatina no mousse, a acidez do limão já deixa o creme com consistência. E na hora de raspar o limão, usa só a parte verde da casca pra não amargar."
  },
  12: {
    nome: "Costela",
    descricao: "Chega de fazer aquele pernil seco na ceia.",
    foto: "fotos/dia-12-costela.jpg",
    video: "https://www.instagram.com/reel/Dg3OA6LsaqO/",
    rendimento: "4 a 6 pessoas",
    tempo: "umas 3 horas, sem contar a marinada",
    ingredientes: [
      "1,5 kg de costelinha suína",
      "3 maçãs Fuji",
      "3 cebolas",
      "4 dentes de alho amassados",
      "2 colheres (sopa) de mostarda Dijon",
      "2 colheres (sopa) de mel",
      "2 colheres (sopa) de vinagre de maçã",
      "2 colheres (sopa) de azeite",
      "150 ml de vinho branco seco",
      "30 g de manteiga",
      "18 g de sal",
      "Pimenta-do-reino a gosto",
      "Tomilho fresco a gosto",
      "Alecrim fresco a gosto"
    ],
    preparo: [
      "Mistura a mostarda, o mel, o vinagre, o azeite, o alho, o sal e a pimenta até virar uma pastinha. Espalha por toda a costelinha, dos dois lados. Se der, deixa marinar por 2 horas na geladeira.",
      "Numa assadeira, coloca as cebolas, o tomilho e o alecrim no fundo. Acomoda a costelinha por cima, com os ossos pra baixo, e coloca o vinho branco no fundo.",
      "Cobre bem com papel-alumínio e leva pro forno a 160\u00a0°C por umas 2 horas.",
      "Tira o papel, distribui as maçãs em gomos grossos, com casca e sem semente, em volta da carne. Coloca a manteiga e rega com o caldo do próprio assado.",
      "Aumenta o forno pra 200\u00a0°C e assa sem o papel por mais 30 a 40 minutos, regando de vez em quando, até ficar bem dourada.",
      "Tira a carne, as maçãs e as cebolas. Leva o caldo pro fogo e deixa reduzir até encorpar. Serve a costelinha com as maçãs, as cebolas e esse molho."
    ],
    dica: "Coloca as maçãs só no final pra elas pegarem o sabor do assado, caramelizarem e ficarem macias sem desmanchar. O vinagre de maçã e o vinho branco equilibram a gordura da carne e o docinho do mel e das frutas."
  },
  13: {
    nome: "Salpicão",
    descricao: "Uma versão mais leve e fresca do tradicional, sem maionese e sem batata palha, com molho de iogurte, um toque de sumac e a crocância das nozes.",
    foto: "fotos/dia-13-salpicao.jpg",
    video: "https://www.instagram.com/p/Dg5y2t6MdrO/",
    rendimento: "umas 16 a 20 barquinhas",
    ingredientes: [
      {grupo: "Salpicão", itens: [
        "2 a 3 pés de mini alface-romana",
        "300 g de frango cozido e desfiado",
        "1 talo de alho-poró",
        "1 maçã verde",
        "1 maçã vermelha",
        "1 cenoura ralada",
        "1/2 lata de milho-verde",
        "50 g de uvas-passas claras e escuras",
        "100 ml de vinho branco seco",
        "60 g de nozes picadas",
        "Suco de 1/2 limão"
      ]},
      {grupo: "Molho", itens: [
        "170 g de iogurte natural integral",
        "100 g de creme de leite",
        "1 colher (sopa) de mostarda Dijon",
        "1 colher (chá) de sumac",
        "2 colheres (sopa) de azeite",
        "Suco de 1/2 limão",
        "Sal e pimenta-do-reino a gosto"
      ]}
    ],
    preparo: [
      "Deixa as uvas-passas hidratando no vinho branco por uns 15 minutos.",
      "Corta o alho-poró em fatias finas, as maçãs em cubinhos com casca e rega com suco de limão pra não escurecer. Rala a cenoura.",
      "Numa tigela, junta o frango desfiado, o alho-poró, as maçãs, a cenoura, o milho e as passas já escorridas. Tempera com sal, pimenta e sumac.",
      "Junta o creme de leite, o iogurte e a mostarda, mistura bem. Coloca o azeite e o suco de limão, mistura de novo e ajusta o tempero.",
      "Separa, higieniza e seca as folhas de mini alface-romana. Distribui o salpicão nas folhas, formando as barquinhas, e finaliza com as nozes picadas."
    ],
    dica: "O sumac é uma especiaria muito usada na culinária do Oriente Médio, que traz uma acidez frutada pro preparo, e as nozes entram no lugar da batata palha, pra dar crocância e sabor."
  },
  14: {
    nome: "Picanha",
    subtitulo: "Na minha ceia de Natal tem que ter picanha.",
    descricao: "Um jeito diferente de servir um dos cortes que todo mundo ama, o glaze agridoce combina super bem com o sabor da carne na brasa.",
    foto: "fotos/dia-14-picanha.jpg",
    video: "https://www.instagram.com/p/Dg8XqFpMHs_/",
    ingredientes: [
      {grupo: "Picanha", itens: [
        "1 peça de picanha",
        "Sal a gosto",
        "Pimenta-do-reino a gosto"
      ]},
      {grupo: "Glaze", itens: [
        "80 ml de whisky",
        "60 g de mel",
        "1 colher (sopa) de mostarda Dijon",
        "1 colher (sopa) de molho inglês",
        "1 colher (sopa) de açúcar mascavo",
        "1 colher (sopa) de vinagre de maçã",
        "20 g de manteiga"
      ]}
    ],
    preparo: [
      "Leva a picanha inteira pra churrasqueira e sela dos dois lados, dourando bem a capa de gordura.",
      "Tira da churrasqueira, corta em steaks grossos e tempera com sal e pimenta-do-reino.",
      "Volta os steaks pra grelha, em brasa forte, até chegar no ponto que você gosta.",
      "Pro glaze, coloca numa frigideira o whisky, o mel, a mostarda, o molho inglês, o açúcar mascavo e o vinagre de maçã. Deixa reduzir em fogo médio pra baixo até ficar com consistência de calda. Finaliza com a manteiga, misturando bem.",
      "Com os steaks no ponto, mergulha no glaze, envolvendo toda a superfície da carne. Deixa descansar uns minutinhos, fatia e finaliza com mais um pouco do molho."
    ]
  },
  15: {
    nome: "Suflê de milho",
    descricao: "Milho com queijo, existe combinação melhor que essa?",
    foto: "fotos/dia-15-sufle.jpg",
    video: "https://www.instagram.com/p/Dg-7WAbsBJ9/",
    forno: "180\u00a0°C",
    ingredientes: [
      "2 latas de milho-verde escorrido (340 g no total)",
      "200 g de creme de leite e 100 ml de leite",
      "100 g de manteiga derretida, mais um pouco pra untar",
      "2 ovos",
      "80 g de fubá fino e 40 g de farinha de trigo",
      "1 colher (sopa) de açúcar e 1/2 colher (chá) de sal",
      "2 colheres (chá) de fermento químico em pó",
      "150 g de queijo meia-cura ralado"
    ],
    preparo: [
      "Preaquece o forno a 180\u00a0°C e unta um refratário médio com manteiga.",
      "Bate metade do milho no liquidificador com o leite, o creme de leite, os ovos e a manteiga já morna.",
      "Numa tigela, mistura o fubá, a farinha, o açúcar e o sal. Junta o creme batido aos poucos, mexendo até desfazer os gruminhos.",
      "Incorpora os grãos de milho que sobraram. Por último, mistura o fermento delicadamente.",
      "Despeja no refratário e distribui o queijo por toda a superfície.",
      "Assa por 35 a 45 minutos. Quando o queijo estiver dourado e o centro firme, mas ainda úmido, tira do forno. Serve de colher, ainda quente."
    ]
  },
  16: {
    nome: "Barquinhas de camarão",
    descricao: "A entrada de Natal que vai impressionar sem dar trabalho.",
    foto: "fotos/dia-16-camarao.jpg",
    video: "https://www.instagram.com/p/DhBgEECs05A/",
    rendimento: "12 a 15 barquinhas",
    forno: "180\u00a0°C",
    ingredientes: [
      "150 g de massa filo e 60 g de manteiga derretida",
      "400 g de camarão limpo e 200 g de requeijão cremoso",
      "1 talo de alho-poró em rodelas finas e 2 dentes de alho picados",
      "1 colher (sopa) de manteiga e 1 fio de azeite",
      "50 ml de vinho branco seco",
      "Raspas de 1 limão-siciliano e suco de 1/2 limão-siciliano",
      "Sal, pimenta-do-reino e cebolete picada a gosto"
    ],
    preparo: [
      "Corta a massa em quadrados de 10 cm. Pra cada barquinha, sobrepõe 4 quadrados, alternando as pontas e pincelando manteiga entre as folhas. Mantém o resto da massa coberto pra não ressecar.",
      "Acomoda em formas de muffin e assa em forno a 180\u00a0°C por 10 a 15 minutos. Desenforma e deixa esfriar. Rende de 12 a 15 barquinhas.",
      "Seca os camarões e tempera com sal e pimenta. Doura em pequenas porções no azeite até ficarem opacos. Reserva um inteiro por barquinha e pica os demais.",
      "Na mesma frigideira, derrete a manteiga e refoga o alho-poró até amaciar. Junta o alho, mexe e coloca o vinho. Raspa o fundo e deixa reduzir bem.",
      "Abaixa o fogo, mistura o requeijão e os camarões picados. Desliga e ajusta o tempero com o suco e parte das raspas de limão.",
      "Recheia só na hora de servir pra manter a massa crocante. Finaliza com os camarões inteiros, a cebolete e as raspas restantes."
    ]
  },
  17: {
    nome: "Tábua de churrasco",
    descricao: "Bife ancho assado e linguiça com queijo brie e, pra dar um toque de Natal, uma geleia de cereja. E claro, todos os cortes são Maturatta, porque Maturatta é churrasco e ponto.",
    foto: "fotos/dia-17-tabua-v2.jpg",
    video: "https://www.instagram.com/p/DhEE6uwMsJM/",
    ingredientes: [
      {grupo: "Bife ancho", itens: [
        "1 peça de bife ancho Maturatta",
        "3 colheres (sopa) de mostarda Dijon",
        "1 colher (sopa) de pimenta-do-reino em grãos",
        "Sal de parrilla a gosto",
        "Alecrim fresco a gosto",
        "Tomilho fresco a gosto"
      ]},
      {grupo: "Linguiça com brie", itens: [
        "1 pacote de linguiça Maturatta",
        "1 peça de queijo brie",
        "3 colheres (sopa) de geleia de pimenta"
      ]}
    ],
    preparo: [
      {titulo: "Bife ancho", texto: [
        "No pilão, macera a pimenta-do-reino, o alecrim, o tomilho e o sal de parrilla.",
        "Espalha a mostarda Dijon por toda a carne e distribui a mistura de temperos.",
        "Leva pra churrasqueira, em brasa moderada, e deixa assar devagar, virando pra dourar todos os lados.",
        "Quando chegar no ponto que você gosta, tira e deixa descansar uns minutinhos. Fatia contra as fibras e serve."
      ]},
      {titulo: "Linguiça com queijo brie", texto: [
        "Assa a linguiça na churrasqueira até ficar dourada e bem cozida.",
        "Coloca o brie numa frigideira de ferro e leva pra churrasqueira até ficar cremoso por dentro.",
        "Corta a linguiça em pedaços e coloca em volta do queijo. Abre a superfície do brie e finaliza com a geleia de pimenta.",
        "Serve ainda quente, mergulhando os pedaços de linguiça no queijo cremoso."
      ]}
    ]
  },
  18: {
    nome: "Chester com farofa",
    descricao: "Esse Chester na churrasqueira fica suculento, uma receita da minha mãe e agora passou pra sua família também.",
    foto: "fotos/dia-18-chester.jpg",
    video: "https://www.instagram.com/p/DhGog_tsmms/",
    ingredientes: [
      "250 g de Farofa Santa Massa, 1 cebola picada e 1 colher (sopa) de manteiga",
      "100 g de uvas-passas e 100 ml de vinho branco seco",
      "100 g de castanhas picadas e salsinha a gosto",
      "Raspas de 2 laranjas, divididas entre a farofa e a manteiga de ervas",
      "1 Chester descongelado e sem os miúdos",
      "150 g de manteiga em temperatura ambiente e 3 dentes de alho amassados",
      "1 colher (sopa) de páprica, tomilho, alecrim e pimenta-do-reino a gosto",
      "1 pacote de Pão de Alho Tradicional Santa Massa"
    ],
    preparo: [
      "Doura a cebola em 1 colher de manteiga. Junta as passas e o vinho e deixa reduzir. Coloca as castanhas e a farofa. Desliga e mistura metade das raspas de laranja e a salsinha.",
      "Mistura os 150 g de manteiga com o alho, a páprica, as ervas picadas, a pimenta e o resto das raspas. Reserva uma parte limpa pra pincelar.",
      "Solta delicadamente a pele do peito com os dedos. Espalha a manteiga por baixo da pele e por fora da ave.",
      "Pouco antes de assar, recheia a cavidade com parte da farofa, sem apertar. Amarra as coxas com barbante culinário. Reserva o resto da farofa à parte.",
      "Assa na churrasqueira tampada, em calor indireto a 160 a 180\u00a0°C, por umas 3 horas. Pincela com a manteiga reservada ao longo do preparo.",
      "Confere com o termômetro se o peito, a parte mais grossa da coxa e o centro do recheio chegaram em pelo menos 74\u00a0°C. Deixa descansar por 15 minutos.",
      "Doura o pão de alho na grelha. Serve com a ave, a farofa úmida do recheio e a farofa reservada."
    ],
    dica: "O melhor jeito de comer é recheando o pão de alho Santa Massa com uma fatia de Chester. Isso muda o seu churrasco."
  },
  19: {
    nome: "Chocotorta",
    subtitulo: "Sobremesa de Natal fácil, sem forno e que fica uma delícia.",
    descricao: "Eu trouxe uma inspiração argentina, chama Chocotorta, e claro, de doce de leite.",
    foto: "fotos/dia-19-chocotorta.jpg",
    video: "https://www.instagram.com/p/DhJOiotsJPG/",
    ingredientes: [
      "500 g de biscoito de chocolate sem recheio",
      "500 g de doce de leite firme",
      "500 g de cream cheese em temperatura ambiente",
      "200 ml de café frio ou leite",
      "Pra ganache opcional, 150 g de chocolate meio amargo picado e 100 g de creme de leite"
    ],
    preparo: [
      "Mexe o cream cheese até ficar liso, junta o doce de leite aos poucos e mistura até virar um creme uniforme.",
      "Coloca o café ou o leite num prato fundo e passa os biscoitos rapidinho, um de cada vez, pra não desmanchar.",
      "Cobre o fundo de uma forma de 20x20 cm com os biscoitos, quebrando alguns pra preencher as laterais. Espalha uma camada de creme e vai alternando biscoito e creme até acabar, finalizando com o creme.",
      "Se quiser a cobertura, aquece o creme de leite até começar a soltar vapor, despeja sobre o chocolate, espera 1 minuto e mexe do centro pras bordas. Deixa amornar e espalha por cima.",
      "Cobre e leva pra geladeira por pelo menos 6 horas. Se puder, faz na véspera, que os biscoitos amolecem e as camadas ficam firmes na hora de cortar."
    ]
  },
  20: {
    nome: "Pastel de linguiça",
    subtitulo: "Entradinha fácil e rápida pra sua ceia de Natal.",
    descricao: "Pastel de frigideira com linguiça e Catupiry, tem coisa melhor que isso?",
    foto: "fotos/dia-20-pastel.jpg",
    video: "https://www.instagram.com/p/DhLzT5VMmQ1/",
    ingredientes: [
      "4 tortillas médias de trigo",
      "300 g de linguiça fresca sem a tripa",
      "120 g de Catupiry ou requeijão culinário firme",
      "80 g de muçarela ralada",
      "2 colheres (sopa) de salsinha picada",
      "1 fio de azeite, se precisar",
      "Geleia de pimenta a gosto pra servir"
    ],
    preparo: [
      "Doura a linguiça numa frigideira, desmanchando bem com a espátula. Cozinha por completo e escorre o excesso de gordura.",
      "Desliga o fogo, espera amornar e mistura o Catupiry e a salsinha. Divide o recheio em 4 partes.",
      "Em uma metade de cada tortilla, espalha parte da muçarela, coloca a linguiça cremosa e cobre com o resto da muçarela, deixando a borda livre.",
      "Dobra ao meio, aperta de leve e doura numa frigideira antiaderente em fogo médio, dos dois lados, até ficar crocante e o queijo derreter.",
      "Corta cada meia-lua em 3 porções e serve na hora com a geleia de pimenta à parte."
    ]
  },
  21: {
    nome: "Crosta de parmesão e\ncrosta de gorgonzola",
    subtitulo: "Fim de ano chama churrasco e churrasco chama Maturatta.",
    descricao: "Pra dar aquele toque especial, preparei a maminha com crosta de parmesão e bife ancho com gorgonzola.",
    foto: "fotos/dia-21-crostas.jpg",
    ingredientes: [
      "2 bifes altos de maminha Maturatta de 250 g cada",
      "2 bifes altos de ancho Maturatta de 250 g cada",
      "Sal de parrilla, pimenta-do-reino e 1 fio de azeite",
      "1 cabeça de alho pra assar",
      "Pra maminha, 20 g de parmesão ralado e 20 g de manteiga macia",
      "Pro ancho, 70 g de gorgonzola e até 10 g de manteiga macia"
    ],
    preparo: [
      "Corta a ponta da cabeça de alho, rega com azeite e tempera com sal. Embrulha em papel-alumínio e assa ao lado do carvão até ficar macio.",
      "Aperta o alho pra tirar a polpa. Amassa 4 dentes com o parmesão e os 20 g de manteiga até virar uma pasta.",
      "Em outra tigela, amassa o gorgonzola com um pouco de alho assado. Acrescenta a manteiga aos poucos, só até dar liga.",
      "Tempera os bifes com sal, leva pra grelha e deixa até dourar dos dois lados.",
      "Pouco antes do ponto que você gosta, distribui a pasta de parmesão sobre a maminha e a de gorgonzola sobre o ancho.",
      "Pra gratinar, usa uma salamandra de churrasqueira ou o grill do forno já aquecido. Fica de olho e tira assim que o queijo borbulhar e dourar.",
      "Deixa descansar uns minutinhos e fatia contra as fibras, mantendo a crosta pra cima."
    ]
  },
};
