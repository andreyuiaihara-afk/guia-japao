// Lugares do roteiro curado.
// Cada lugar: id (único), nome, cidade, lat, lon, raio (metros para disparar a narração),
// e texto (o que será narrado).
// Para acrescentar um lugar novo, copie um bloco e ajuste os campos.

window.LUGARES = [
  // ---------------- Tóquio ----------------
  {
    id: 'kaminarimon', nome: 'Kaminarimon, o Portão do Trovão', cidade: 'Tóquio',
    lat: 35.71106, lon: 139.79635, raio: 60,
    texto: 'Você está diante do Kaminarimon, o Portão do Trovão, a entrada principal do templo Sensō-ji. A enorme lanterna vermelha no centro pesa cerca de setecentos quilos. Dos lados ficam as estátuas de Fūjin, o deus do vento, e Raijin, o deus do trovão, protetores do templo. O portão foi destruído por um incêndio em 1865, e a versão atual é de 1960, doada por Kōnosuke Matsushita, fundador da Panasonic. Daqui começa a Nakamise-dōri, uma rua de cerca de duzentos e cinquenta metros com lojinhas de doces tradicionais e lembranças. Vale provar o ningyō-yaki, bolinhos recheados de feijão doce, e o kaminari-okoshi, um crocante de arroz que é a especialidade do bairro.'
  },
  {
    id: 'sensoji', nome: 'Templo Sensō-ji', cidade: 'Tóquio',
    lat: 35.71482, lon: 139.79676, raio: 90,
    texto: 'Este é o Sensō-ji, o templo budista mais antigo de Tóquio. Conta a lenda que, no ano de 628, dois irmãos pescadores encontraram no rio Sumida uma pequena estátua de Kannon, a deusa da misericórdia. Eles devolveram a estátua ao rio várias vezes, e ela sempre voltava para a rede. O templo foi construído para guardá-la, e a estátua nunca é mostrada ao público. Antes do salão principal fica um grande incensário: as pessoas puxam a fumaça com as mãos para o corpo, porque se acredita que ela traz saúde. Ao lado ficam as omikuji, tirinhas de papel com a sorte. Se a sua sorte vier ruim, o costume é amarrá-la no suporte de metal e deixá-la no templo. Quase tudo aqui foi destruído pelos bombardeios de 1945 e reconstruído depois da guerra, incluindo o salão principal e o pagode de cinco andares.'
  },
  {
    id: 'skytree', nome: 'Tokyo Skytree', cidade: 'Tóquio',
    lat: 35.71006, lon: 139.81072, raio: 250,
    texto: 'À vista, a Tokyo Skytree, a torre mais alta do mundo, com seiscentos e trinta e quatro metros. A altura não foi escolhida por acaso: em japonês, os números seis, três e quatro podem ser lidos como mu, sa e shi, que lembram Musashi, o nome antigo da região de Tóquio. Inaugurada em 2012, ela transmite sinais de televisão e rádio e foi projetada para resistir a terremotos com uma ideia tirada dos pagodes antigos: um pilar central de concreto, separado da estrutura externa, ajuda a amortecer o balanço. Os mirantes ficam a trezentos e cinquenta e a quatrocentos e cinquenta metros de altura. Em dias claros, dá para ver o Monte Fuji.'
  },
  {
    id: 'meiji', nome: 'Santuário Meiji', cidade: 'Tóquio',
    lat: 35.6697, lon: 139.7013, raio: 150,
    texto: 'Você está entrando no Santuário Meiji, o Meiji Jingū, dedicado ao imperador Meiji e à imperatriz Shōken. Meiji governou de 1867 a 1912 e conduziu a modernização do Japão, abrindo o país ao Ocidente. O santuário foi inaugurado em 1920, destruído nos bombardeios de 1945 e reconstruído em 1958. A floresta ao redor parece natural, mas foi plantada: cerca de cem mil árvores foram doadas por pessoas de todo o Japão. No caminho você verá uma parede de barris de saquê oferecidos aos deuses e, do outro lado, barris de vinho da Borgonha, um símbolo da abertura do imperador ao Ocidente. Antes de rezar, os japoneses purificam as mãos e a boca na fonte de água. Diante do santuário, o ritual é: duas reverências, duas palmas e mais uma reverência.'
  },
  {
    id: 'hachiko', nome: 'Estátua de Hachikō', cidade: 'Tóquio',
    lat: 35.65910, lon: 139.70060, raio: 40,
    texto: 'Esta é a estátua de Hachikō, o cão mais famoso do Japão. Hachikō era um cão da raça akita que, todas as tardes, esperava aqui na estação de Shibuya o seu dono, o professor Hidesaburō Ueno, que voltava da universidade. Em 1925 o professor morreu de repente, no trabalho, e nunca mais voltou. Mesmo assim, Hachikō continuou vindo à estação todos os dias, por quase dez anos, até morrer em 1935. A história comoveu o país, e a primeira estátua foi feita em 1934, com o próprio Hachikō ainda vivo. Ela foi derretida durante a guerra para aproveitar o metal, e a atual é de 1948. Hoje é o ponto de encontro mais popular de Tóquio.'
  },
  {
    id: 'shibuya', nome: 'Cruzamento de Shibuya', cidade: 'Tóquio',
    lat: 35.65949, lon: 139.70051, raio: 50,
    texto: 'Este é o cruzamento de Shibuya, um dos mais movimentados do mundo. Quando os semáforos de pedestres abrem, todos os carros param ao mesmo tempo e as pessoas atravessam em todas as direções, inclusive na diagonal. Em horários de pico, estima-se que até três mil pessoas atravessem a cada sinal verde. Apesar da multidão, quase ninguém esbarra em ninguém. Para ver de cima, há mirantes nos prédios ao redor, como o Shibuya Sky, no topo do edifício Shibuya Scramble Square.'
  },
  {
    id: 'tokyotower', nome: 'Torre de Tóquio', cidade: 'Tóquio',
    lat: 35.65858, lon: 139.74543, raio: 200,
    texto: 'Esta é a Torre de Tóquio, inaugurada em 1958, com trezentos e trinta e três metros, um pouco mais alta que a Torre Eiffel, na qual foi inspirada. As cores branca e laranja seguem as normas de segurança da aviação. Por mais de cinquenta anos ela foi a principal antena de televisão da cidade e a estrutura mais alta do Japão, até a construção da Skytree. É um símbolo da reconstrução do país depois da guerra: parte do aço veio de tanques americanos desmontados, usados na Guerra da Coreia.'
  },

  // ---------------- Quioto ----------------
  {
    id: 'fushimi', nome: 'Fushimi Inari Taisha', cidade: 'Quioto',
    lat: 34.96714, lon: 135.77267, raio: 150,
    texto: 'Bem-vindo ao Fushimi Inari Taisha, o santuário principal de Inari, a divindade do arroz, da fertilidade e da prosperidade nos negócios. Ele é a sede de cerca de trinta mil santuários de Inari espalhados pelo Japão, e suas origens remontam ao ano de 711. O caminho que sobe o monte Inari é coberto por milhares de portais torii vermelho-alaranjados. Cada um foi doado por uma empresa ou pessoa, e o nome do doador e a data estão escritos na parte de trás. As estátuas de raposas são as mensageiras de Inari, e muitas carregam na boca uma chave, que representa o celeiro de arroz. A trilha completa até o topo, a duzentos e trinta e três metros, leva de duas a três horas, ida e volta. Se não quiser ir até o fim, o cruzamento de Yotsutsuji, mais ou menos na metade, tem uma bela vista de Quioto.'
  },
  {
    id: 'kiyomizu', nome: 'Templo Kiyomizu-dera', cidade: 'Quioto',
    lat: 34.99485, lon: 135.78502, raio: 150,
    texto: 'Este é o Kiyomizu-dera, o Templo da Água Pura, fundado em 778. Os edifícios atuais foram reconstruídos em 1633. O destaque é a grande varanda de madeira do salão principal, a cerca de treze metros de altura, sustentada por enormes pilares encaixados sem o uso de pregos. Ela deu origem a uma expressão japonesa: pular da varanda do Kiyomizu significa tomar coragem para uma grande decisão, como quando dizemos jogar-se de cabeça. Lá embaixo fica a cachoeira Otowa, que dá nome ao templo. A água cai em três fios, associados à longevidade, ao amor e ao sucesso nos estudos. Diz a tradição que se deve beber de apenas um; beber dos três seria ganância. O templo faz parte do Patrimônio Mundial da UNESCO.'
  },
  {
    id: 'kinkakuji', nome: 'Kinkaku-ji, o Pavilhão Dourado', cidade: 'Quioto',
    lat: 35.03937, lon: 135.72924, raio: 150,
    texto: 'Diante de você, o Kinkaku-ji, o Pavilhão Dourado. Os dois andares superiores são revestidos de folhas de ouro. Ele foi construído como casa de descanso do xogum Ashikaga Yoshimitsu, no fim do século catorze, e virou um templo zen após a sua morte, em 1408. Cada andar tem um estilo diferente: o primeiro, de palácio aristocrático; o segundo, de casa de samurai; e o terceiro, de templo zen. No telhado há uma fênix dourada. Em 1950, um jovem monge ateou fogo ao pavilhão, que foi completamente destruído; a reconstrução fiel foi concluída em 1955. O episódio inspirou o romance O Templo do Pavilhão Dourado, de Yukio Mishima. O reflexo no lago, chamado Lago Espelho, é a foto clássica de Quioto.'
  },
  {
    id: 'arashiyama', nome: 'Floresta de bambus de Arashiyama', cidade: 'Quioto',
    lat: 35.01704, lon: 135.67133, raio: 150,
    texto: 'Você está entrando na floresta de bambus de Arashiyama, em Sagano. Os bambus passam de vinte metros de altura, e algumas espécies podem crescer quase um metro em um único dia. Pare um instante e escute: o som do vento nas folhas foi escolhido pelo Ministério do Meio Ambiente do Japão como uma das cem paisagens sonoras do país que merecem ser preservadas. Na cultura japonesa, o bambu simboliza força e flexibilidade, porque se curva com o vento sem quebrar. Pertinho daqui fica o templo Tenryū-ji, também Patrimônio Mundial, com um jardim zen do século catorze. Dica: a floresta é bem mais tranquila logo cedo pela manhã.'
  },

  // ---------------- Nara ----------------
  {
    id: 'todaiji', nome: 'Tōdai-ji e o Grande Buda', cidade: 'Nara',
    lat: 34.68895, lon: 135.83986, raio: 120,
    texto: 'Este é o Tōdai-ji e, lá dentro, o Grande Buda de Nara, uma estátua de bronze com cerca de quinze metros de altura. Ela representa o Buda Vairocana, foi encomendada pelo imperador Shōmu e consagrada em 752. O salão que a abriga, o Daibutsuden, é um dos maiores edifícios de madeira do mundo, e mesmo assim a versão atual, de 1709, tem só cerca de dois terços do tamanho do original. Atrás do Buda há um pilar de madeira com um buraco na base, do tamanho de uma narina da estátua. Dizem que quem passa por ele terá boa sorte e iluminação. No portão de entrada, o Nandaimon, repare nos dois guardiões de madeira, com mais de oito metros, esculpidos em 1203 pelos mestres Unkei e Kaikei.'
  },
  {
    id: 'naraparque', nome: 'Parque de Nara e os cervos', cidade: 'Nara',
    lat: 34.68515, lon: 135.84300, raio: 300,
    texto: 'Você está no Parque de Nara, onde vivem mais de mil cervos soltos. Segundo a tradição, um deus do santuário Kasuga Taisha chegou a Nara montado num cervo branco, e desde então os cervos são considerados mensageiros divinos. Hoje são protegidos como Monumento Natural Nacional. Muitos aprenderam a fazer uma reverência com a cabeça para pedir os biscoitos shika senbei, vendidos nas barraquinhas. Cuidado: eles podem ficar insistentes, dar cabeçadas e mordiscar papéis e roupas. Mostre as mãos vazias quando os biscoitos acabarem e não dê outros alimentos.'
  },

  // ---------------- Osaka ----------------
  {
    id: 'osakajo', nome: 'Castelo de Osaka', cidade: 'Osaka',
    lat: 34.68737, lon: 135.52589, raio: 200,
    texto: 'Este é o Castelo de Osaka, construído a partir de 1583 por Toyotomi Hideyoshi, o líder que unificou o Japão no fim do período das guerras civis. O castelo original foi destruído em 1615, quando o clã Tokugawa derrotou os herdeiros de Hideyoshi, e depois foi reconstruído e destruído outras vezes. A torre principal atual é de 1931, feita em concreto armado, e por dentro funciona como museu, com um mirante no oitavo andar. Repare no tamanho das pedras das muralhas: algumas pesam mais de cem toneladas e foram trazidas de longe, sem máquinas modernas. Os peixes dourados no telhado são shachihoko, criaturas míticas que, segundo a crença, protegiam o castelo contra incêndios.'
  },
  {
    id: 'dotonbori', nome: 'Dōtonbori', cidade: 'Osaka',
    lat: 34.66884, lon: 135.50124, raio: 120,
    texto: 'Você está em Dōtonbori, o coração da vida noturna e da comida de rua de Osaka. O canal foi aberto no início do século dezessete por iniciativa de Yasui Dōton, que deu nome ao bairro, e a região virou um centro de teatros kabuki e de bonecos. Osaka tem fama de ser a cozinha do Japão, e existe até uma palavra local, kuidaore, algo como comer até falir. Experimente o takoyaki, bolinhos com pedaços de polvo, e o okonomiyaki, uma panqueca salgada feita na chapa. O painel luminoso do corredor da Glico, de braços erguidos, está aqui desde 1935 e é a foto obrigatória da ponte Ebisubashi.'
  },

  // ---------------- Hiroshima e Miyajima ----------------
  {
    id: 'genbaku', nome: 'Cúpula da Bomba Atômica', cidade: 'Hiroshima',
    lat: 34.39549, lon: 132.45360, raio: 120,
    texto: 'Você está diante da Cúpula da Bomba Atômica, o Genbaku Dome. O prédio foi projetado pelo arquiteto tcheco Jan Letzel e inaugurado em 1915 como salão de exposições industriais da província. Em 6 de agosto de 1945, às oito e quinze da manhã, a primeira bomba atômica usada numa guerra explodiu a cerca de seiscentos metros de altura, quase sobre este ponto. Todos que estavam no prédio morreram, mas parte das paredes resistiu, justamente porque a explosão veio de cima. Estima-se que cerca de cento e quarenta mil pessoas tenham morrido até o fim de 1945. A ruína foi mantida exatamente como ficou e, em 1996, tornou-se Patrimônio Mundial da UNESCO, como lembrete da destruição causada pelas armas nucleares e um apelo pela paz.'
  },
  {
    id: 'sadako', nome: 'Monumento das Crianças pela Paz', cidade: 'Hiroshima',
    lat: 34.39389, lon: 132.45247, raio: 50,
    texto: 'Este é o Monumento das Crianças pela Paz. Ele homenageia Sadako Sasaki, que tinha dois anos quando a bomba caiu e, aos doze, desenvolveu leucemia causada pela radiação. Inspirada na lenda de que quem dobra mil garças de papel tem um desejo realizado, ela dobrou garças no hospital até a sua morte, em 1955. Seus colegas de escola iniciaram uma campanha que arrecadou dinheiro no Japão inteiro para construir este monumento, inaugurado em 1958. No alto, a estátua de uma menina ergue uma garça dourada. Até hoje chegam aqui, todos os anos, milhões de garças de papel enviadas por crianças do mundo todo, expostas nas cabines ao redor.'
  },
  {
    id: 'itsukushima', nome: 'Torii flutuante de Itsukushima', cidade: 'Miyajima',
    lat: 34.29620, lon: 132.31960, raio: 250,
    texto: 'À sua frente, o grande torii do Santuário de Itsukushima, um dos cenários mais famosos do Japão. O portal tem cerca de dezesseis metros de altura e não está enterrado no fundo do mar: fica de pé apenas pelo próprio peso, de cerca de sessenta toneladas. Com a maré alta, parece flutuar sobre a água; com a maré baixa, é possível caminhar até ele pela areia. O santuário também foi construído sobre a água, porque a ilha inteira era considerada sagrada e as pessoas comuns não podiam pisar nela. Sua forma atual vem do século doze, do tempo de Taira no Kiyomori. É Patrimônio Mundial da UNESCO desde 1996. Confira a tábua de marés do dia para ver as duas versões.'
  }
];
