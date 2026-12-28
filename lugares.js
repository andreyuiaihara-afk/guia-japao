// Lugares do roteiro curado.
// Cada lugar: id (único), nome, cidade, lat, lon, raio (metros para disparar a narração)
// wiki (opcional: título na Wikipédia em inglês, para a foto) e texto (o que será narrado).
// Para acrescentar um lugar novo, copie um bloco e ajuste os campos.

window.LUGARES = [
  // ---------------- Tóquio ----------------
  {
    id: 'kaminarimon', nome: 'Kaminarimon, o Portão do Trovão', cidade: 'Tóquio',
    lat: 35.71106, lon: 139.79635, raio: 60, wiki: 'Kaminarimon',
    texto: 'Você está diante do Kaminarimon, o Portão do Trovão, a entrada principal do templo Sensō-ji. A enorme lanterna vermelha no centro pesa cerca de setecentos quilos. Dos lados ficam as estátuas de Fūjin, o deus do vento, e Raijin, o deus do trovão, protetores do templo. O portão foi destruído por um incêndio em 1865, e a versão atual é de 1960, doada por Kōnosuke Matsushita, fundador da Panasonic. Daqui começa a Nakamise-dōri, uma rua de cerca de duzentos e cinquenta metros com lojinhas de doces tradicionais e lembranças. Vale provar o ningyō-yaki, bolinhos recheados de feijão doce, e o kaminari-okoshi, um crocante de arroz que é a especialidade do bairro.'
  },
  {
    id: 'sensoji', nome: 'Templo Sensō-ji', cidade: 'Tóquio',
    lat: 35.71482, lon: 139.79676, raio: 90, wiki: 'Sensō-ji',
    texto: 'Este é o Sensō-ji, o templo budista mais antigo de Tóquio. Conta a lenda que, no ano de 628, dois irmãos pescadores encontraram no rio Sumida uma pequena estátua de Kannon, a deusa da misericórdia. Eles devolveram a estátua ao rio várias vezes, e ela sempre voltava para a rede. O templo foi construído para guardá-la, e a estátua nunca é mostrada ao público. Antes do salão principal fica um grande incensário: as pessoas puxam a fumaça com as mãos para o corpo, porque se acredita que ela traz saúde. Ao lado ficam as omikuji, tirinhas de papel com a sorte. Se a sua sorte vier ruim, o costume é amarrá-la no suporte de metal e deixá-la no templo. Quase tudo aqui foi destruído pelos bombardeios de 1945 e reconstruído depois da guerra, incluindo o salão principal e o pagode de cinco andares.'
  },
  {
    id: 'skytree', nome: 'Tokyo Skytree', cidade: 'Tóquio',
    lat: 35.71006, lon: 139.81072, raio: 250, wiki: 'Tokyo Skytree',
    texto: 'À vista, a Tokyo Skytree, a torre mais alta do mundo, com seiscentos e trinta e quatro metros. A altura não foi escolhida por acaso: em japonês, os números seis, três e quatro podem ser lidos como mu, sa e shi, que lembram Musashi, o nome antigo da região de Tóquio. Inaugurada em 2012, ela transmite sinais de televisão e rádio e foi projetada para resistir a terremotos com uma ideia tirada dos pagodes antigos: um pilar central de concreto, separado da estrutura externa, ajuda a amortecer o balanço. Os mirantes ficam a trezentos e cinquenta e a quatrocentos e cinquenta metros de altura. Em dias claros, dá para ver o Monte Fuji.'
  },
  {
    id: 'meiji', nome: 'Santuário Meiji', cidade: 'Tóquio',
    lat: 35.66970, lon: 139.70130, raio: 150, wiki: 'Meiji Shrine',
    texto: 'Você está entrando no Santuário Meiji, o Meiji Jingū, dedicado ao imperador Meiji e à imperatriz Shōken. Meiji governou de 1867 a 1912 e conduziu a modernização do Japão, abrindo o país ao Ocidente. O santuário foi inaugurado em 1920, destruído nos bombardeios de 1945 e reconstruído em 1958. A floresta ao redor parece natural, mas foi plantada: cerca de cem mil árvores foram doadas por pessoas de todo o Japão. No caminho você verá uma parede de barris de saquê oferecidos aos deuses e, do outro lado, barris de vinho da Borgonha, um símbolo da abertura do imperador ao Ocidente. Antes de rezar, os japoneses purificam as mãos e a boca na fonte de água. Diante do santuário, o ritual é: duas reverências, duas palmas e mais uma reverência.'
  },
  {
    id: 'hachiko', nome: 'Estátua de Hachikō', cidade: 'Tóquio',
    lat: 35.65910, lon: 139.70060, raio: 40, wiki: 'Hachikō',
    texto: 'Esta é a estátua de Hachikō, o cão mais famoso do Japão. Hachikō era um cão da raça akita que, todas as tardes, esperava aqui na estação de Shibuya o seu dono, o professor Hidesaburō Ueno, que voltava da universidade. Em 1925 o professor morreu de repente, no trabalho, e nunca mais voltou. Mesmo assim, Hachikō continuou vindo à estação todos os dias, por quase dez anos, até morrer em 1935. A história comoveu o país, e a primeira estátua foi feita em 1934, com o próprio Hachikō ainda vivo. Ela foi derretida durante a guerra para aproveitar o metal, e a atual é de 1948. Hoje é o ponto de encontro mais popular de Tóquio.'
  },
  {
    id: 'shibuya', nome: 'Cruzamento de Shibuya', cidade: 'Tóquio',
    lat: 35.65949, lon: 139.70051, raio: 50, wiki: 'Shibuya Crossing',
    texto: 'Este é o cruzamento de Shibuya, um dos mais movimentados do mundo. Quando os semáforos de pedestres abrem, todos os carros param ao mesmo tempo e as pessoas atravessam em todas as direções, inclusive na diagonal. Em horários de pico, estima-se que até três mil pessoas atravessem a cada sinal verde. Apesar da multidão, quase ninguém esbarra em ninguém. Para ver de cima, há mirantes nos prédios ao redor, como o Shibuya Sky, no topo do edifício Shibuya Scramble Square.'
  },
  {
    id: 'tokyotower', nome: 'Torre de Tóquio', cidade: 'Tóquio',
    lat: 35.65858, lon: 139.74543, raio: 200, wiki: 'Tokyo Tower',
    texto: 'Esta é a Torre de Tóquio, inaugurada em 1958, com trezentos e trinta e três metros, um pouco mais alta que a Torre Eiffel, na qual foi inspirada. As cores branca e laranja seguem as normas de segurança da aviação. Por mais de cinquenta anos ela foi a principal antena de televisão da cidade e a estrutura mais alta do Japão, até a construção da Skytree. É um símbolo da reconstrução do país depois da guerra: parte do aço veio de tanques americanos desmontados, usados na Guerra da Coreia.'
  },
  {
    id: 'bigsight', nome: 'Tokyo Big Sight', cidade: 'Tóquio',
    lat: 35.63010, lon: 139.79440, raio: 200, wiki: 'Tokyo Big Sight',
    texto: 'Este é o Tokyo Big Sight, o maior centro de convenções do Japão, inaugurado em 1996 em Ariake, sobre terrenos ganhos ao mar na baía de Tóquio. O prédio de conferências, com suas quatro pirâmides invertidas, virou um símbolo da região. Aqui acontecem grandes feiras, como a Comiket, a maior feira de quadrinhos independentes do mundo, que reúne centenas de milhares de pessoas a cada edição. Em frente à entrada, repare na escultura gigante de um serrote vermelho cortando o chão, obra dos artistas Claes Oldenburg e Coosje van Bruggen. Toda esta área de Ariake e Odaiba foi construída sobre aterros, e boa parte dela recebeu instalações dos Jogos Olímpicos de Tóquio, realizados em 2021.'
  },
  {
    id: 'daibapark', nome: 'Parque Daiba, a origem de Odaiba', cidade: 'Tóquio',
    lat: 35.63420, lon: 139.77160, raio: 150,
    texto: 'Este é o Parque Daiba, que guarda a origem do nome Odaiba. Em 1853, os navios negros do comodoro americano Matthew Perry entraram na baía exigindo a abertura do Japão ao comércio. Assustado, o governo dos xoguns mandou construir às pressas ilhas artificiais com baterias de canhões para proteger a cidade. Daiba quer dizer bateria, e o O na frente é uma forma de respeito. Os canhões nunca foram usados, e das ilhas originais restam só duas. Esta é uma delas: dá para caminhar entre os muros de pedra e ver as bases onde ficavam os canhões. A vista da Rainbow Bridge e de Tóquio daqui é excelente.'
  },
  {
    id: 'liberdade', nome: 'Estátua da Liberdade e Rainbow Bridge', cidade: 'Tóquio',
    lat: 35.62760, lon: 139.77180, raio: 100, wiki: 'Rainbow Bridge (Tokyo)',
    texto: 'Sim, é uma Estátua da Liberdade. Em 1998, durante o Ano da França no Japão, a estátua da Liberdade de Paris foi emprestada e trazida para cá. Fez tanto sucesso que, depois que ela voltou, esta réplica foi instalada, em 2000. Atrás dela fica a Rainbow Bridge, uma ponte pênsil de dois andares inaugurada em 1993, que liga Odaiba ao centro de Tóquio. No andar de cima passa a via expressa; no de baixo, uma avenida, o trem automático Yurikamome, que anda sem maquinista, e passarelas para pedestres, que permitem atravessar a pé em cerca de meia hora. À noite, a ponte e a vista de Tóquio iluminada formam um dos cenários mais bonitos da cidade.'
  },
  {
    id: 'fujitv', nome: 'Prédio da Fuji TV', cidade: 'Tóquio',
    lat: 35.62700, lon: 139.77500, raio: 120,
    texto: 'Este é o prédio da Fuji Television, uma das principais emissoras do Japão, projetado pelo arquiteto Kenzo Tange e concluído em 1996. A esfera de titânio presa entre as torres pesa cerca de mil e duzentas toneladas e abriga um mirante, de onde se vê a baía, a Rainbow Bridge e, em dias claros, o Monte Fuji. Kenzo Tange é o mesmo arquiteto do Parque Memorial da Paz de Hiroshima, que vocês também vão visitar. O prédio aparece em muitos animes e filmes ambientados em Tóquio.'
  },
  {
    id: 'gundam', nome: 'Unicorn Gundam em tamanho real', cidade: 'Tóquio',
    lat: 35.62500, lon: 139.77560, raio: 100,
    texto: 'Diante do DiverCity Tokyo Plaza está o Unicorn Gundam em tamanho real, com cerca de vinte metros de altura. Gundam é uma das séries de robôs gigantes mais populares do Japão, criada em 1979, e este modelo, instalado em 2017, substituiu o Gundam original que ficava aqui desde 2012. Ele não fica parado: em horários marcados, partes da armadura se abrem, o chifre se divide e luzes se acendem, numa transformação com música e projeções, especialmente bonita à noite.'
  },

  // ---------------- Okinawa · Naha ----------------
  {
    id: 'shuri', nome: 'Castelo de Shuri', cidade: 'Okinawa · Naha',
    lat: 26.21720, lon: 127.71800, raio: 250, wiki: 'Shuri Castle',
    texto: 'O Castelo de Shuri foi, por cerca de quatrocentos e cinquenta anos, o palácio dos reis de Ryukyu, um reino independente que existiu de 1429 a 1879 e prosperou com o comércio entre China, Japão, Coreia e Sudeste Asiático. Por isso a arquitetura mistura estilos chinês e japonês, com o vermelho laca e dragões por toda parte. O castelo foi arrasado na Batalha de Okinawa, em 1945, porque o exército japonês instalou seu quartel-general em túneis logo abaixo dele. Foi reconstruído em 1992, e as fundações originais são Patrimônio Mundial da UNESCO desde 2000. Em outubro de 2019, um incêndio destruiu o salão principal, o Seiden, e outros edifícios. A reconstrução estava prevista para terminar no fim de 2026; confira no local o que já está aberto. Na entrada fica o portão Shureimon, que aparece na nota de dois mil ienes.'
  },
  {
    id: 'kokusaidori', nome: 'Kokusai-dōri', cidade: 'Okinawa · Naha',
    lat: 26.21550, lon: 127.68650, raio: 400,
    texto: 'Esta é a Kokusai-dōri, a Rua Internacional, a avenida mais famosa de Naha, com cerca de um quilômetro e seiscentos metros. Depois da Batalha de Okinawa, a região era só escombros, e a rua se reergueu tão depressa que ganhou o apelido de Milagre da Milha. O nome vem de um cinema do pós-guerra, o Teatro Internacional Ernie Pyle. Até 1972, Okinawa ficou sob administração dos Estados Unidos, e a influência americana ainda aparece nas lojas e na comida, como o taco rice, inventado na ilha. Vale provar a tortinha de batata-doce roxa, o beni-imo; o sata andagi, um bolinho frito que lembra o nosso bolinho de chuva; e o awamori, a aguardente de arroz de Okinawa. Pelas galerias cobertas que saem daqui você chega ao mercado de Makishi e à rua das cerâmicas de Tsuboya.'
  },
  {
    id: 'makishi', nome: 'Mercado Público de Makishi', cidade: 'Okinawa · Naha',
    lat: 26.21434, lon: 127.68927, raio: 80,
    texto: 'Este é o Primeiro Mercado Público de Makishi, conhecido como a cozinha de Naha. Ele nasceu de um mercado informal do pós-guerra e ganhou um prédio novo em 2023. No térreo ficam as bancas de peixes de cores fortes, típicos dos recifes de coral, como o peixe-papagaio azul, além de lagostas, polvos e carne de porco, que na culinária de Okinawa se aproveita por inteiro, das orelhas aos pés. O esquema é curioso: você escolhe e compra o peixe no térreo e leva para um dos restaurantes do andar de cima, que o prepara na hora, cobrando uma taxa pelo preparo. Experimente também o umibudō, uma alga chamada uva-do-mar, que estoura na boca como pequenas bolinhas.'
  },
  {
    id: 'tsuboya', nome: 'Tsuboya Yachimun-dōri', cidade: 'Okinawa · Naha',
    lat: 26.21245, lon: 127.69170, raio: 150,
    texto: 'Você está na Tsuboya Yachimun-dōri, a rua das cerâmicas. Yachimun quer dizer cerâmica no idioma de Okinawa. Em 1682, o governo do reino de Ryukyu reuniu aqui os fornos espalhados pela ilha, e o bairro produz cerâmica há mais de trezentos anos. Repare na rua de pedras, nos muros com cacos de cerâmica e no antigo forno escalonado, construído na encosta. Há dois estilos principais: o arayachi, rústico e sem esmalte, usado em potes de água e de awamori, e o jōyachi, esmaltado e decorado, usado em pratos e tigelas. Por toda parte você verá os shīsā, os leões guardiões das casas de Okinawa. Eles costumam vir em par: diz-se que o de boca aberta afasta os maus espíritos e o de boca fechada guarda a boa sorte. O Museu da Cerâmica de Tsuboya, nesta rua, conta essa história.'
  },

  // ---------------- Okinawa · Norte (passeio de um dia) ----------------
  {
    id: 'manzamo', nome: 'Cabo Manzamo', cidade: 'Okinawa · Norte',
    lat: 26.50495, lon: 127.85054, raio: 200,
    texto: 'Este é o Cabo Manzamo, um penhasco de calcário de coral sobre o mar, com uma formação que lembra a tromba de um elefante. O nome tem uma história: no século dezoito, o rei Shō Kei, de Ryukyu, passou por aqui e disse que o gramado no alto do penhasco era grande o bastante para dez mil pessoas se sentarem. Man quer dizer dez mil, za é sentar, e mō, campo. A água ao redor tem tons de azul-turquesa por causa dos recifes de coral rasos. É um dos pontos mais fotografados de Okinawa, especialmente ao pôr do sol.'
  },
  {
    id: 'churaumi', nome: 'Aquário Okinawa Churaumi', cidade: 'Okinawa · Norte',
    lat: 26.69431, lon: 127.87798, raio: 200, wiki: 'Okinawa Churaumi Aquarium',
    texto: 'Chegamos ao Aquário Okinawa Churaumi. Churaumi quer dizer mar bonito no idioma local. Inaugurado em 2002, no parque da Exposição Oceânica de 1975, ele é famoso pelo tanque Mar de Kuroshio, com sete mil e quinhentas toneladas de água e um painel de acrílico de mais de oito metros de altura por vinte e dois e meio de largura. Ali nadam tubarões-baleia, o maior peixe do mundo, e raias-manta gigantes. Foi neste aquário que nasceu, em 2007, a primeira raia-manta em cativeiro de que se tem registro. Tente estar diante do tanque no horário da alimentação dos tubarões-baleia, quando eles se erguem quase na vertical para comer. Lá fora, o parque tem apresentações gratuitas de golfinhos.'
  },
  {
    id: 'bise', nome: 'Vila de Bise e as árvores fukugi', cidade: 'Okinawa · Norte',
    lat: 26.70300, lon: 127.88000, raio: 250,
    texto: 'Você está em Bise, uma vila de pescadores famosa pelos caminhos sombreados por árvores fukugi. São cerca de vinte mil árvores, algumas com mais de trezentos anos, plantadas em fileiras densas ao redor das casas para protegê-las dos tufões e do vento salgado do mar. Os túneis verdes formam vielas de areia tranquilas e frescas, ótimas para caminhar ou pedalar. No fim das vielas fica a praia de Bise, de onde se vê a ilha de Iejima, com sua montanha em forma de cone. Daqui até o aquário Churaumi é uma caminhada curta.'
  },
  {
    id: 'nakijin', nome: 'Ruínas do Castelo de Nakijin', cidade: 'Okinawa · Norte',
    lat: 26.69140, lon: 127.92920, raio: 250, wiki: 'Nakijin Castle',
    texto: 'Estas são as ruínas do Castelo de Nakijin, uma gusuku, nome dado às fortalezas de Okinawa. No século catorze, antes da unificação do reino de Ryukyu, a ilha estava dividida em três reinos, e Nakijin era a sede do reino do norte, Hokuzan. As muralhas de calcário, com cerca de um quilômetro e meio, seguem as curvas do terreno como uma serpente, bem diferente dos castelos japoneses. Em 1416, o castelo foi conquistado pelo reino do centro, que pouco depois unificou a ilha. Desde 2000, as ruínas fazem parte do Patrimônio Mundial da UNESCO. Lá do alto, a vista do mar da China Oriental é linda, e em janeiro as cerejeiras daqui estão entre as primeiras a florescer no Japão.'
  },
  {
    id: 'kouri', nome: 'Ponte e Ilha de Kouri', cidade: 'Okinawa · Norte',
    lat: 26.68400, lon: 128.01300, raio: 700, wiki: 'Kōri Island',
    texto: 'À frente, a ponte de Kouri, com quase dois quilômetros sobre um mar de águas transparentes, ligando a ilha de Yagaji à pequena ilha de Kouri. Inaugurada em 2005, ela está entre as pontes de travessia gratuita mais longas do Japão. Kouri é chamada de Ilha do Amor: uma lenda local conta que ali viveram um homem e uma mulher que deram origem ao povo de Okinawa, como Adão e Eva. Na praia de Tinu, no norte da ilha, há duas rochas que, vistas de certo ângulo, formam um coração, a famosa Heart Rock. A cor do mar sob a ponte, em faixas de verde e azul, é a melhor foto do passeio.'
  },

  // ---------------- Hiroshima ----------------
  {
    id: 'genbaku', nome: 'Cúpula da Bomba Atômica', cidade: 'Hiroshima',
    lat: 34.39549, lon: 132.45360, raio: 120, wiki: 'Hiroshima Peace Memorial',
    texto: 'Você está diante da Cúpula da Bomba Atômica, o Genbaku Dome. O prédio foi projetado pelo arquiteto tcheco Jan Letzel e inaugurado em 1915 como salão de exposições industriais da província. Em 6 de agosto de 1945, às oito e quinze da manhã, a primeira bomba atômica usada numa guerra explodiu a cerca de seiscentos metros de altura, quase sobre este ponto. Todos que estavam no prédio morreram, mas parte das paredes resistiu, justamente porque a explosão veio de cima. Estima-se que cerca de cento e quarenta mil pessoas tenham morrido até o fim de 1945. A ruína foi mantida exatamente como ficou e, em 1996, tornou-se Patrimônio Mundial da UNESCO, como lembrete da destruição causada pelas armas nucleares e um apelo pela paz.'
  },
  {
    id: 'sadako', nome: 'Monumento das Crianças pela Paz', cidade: 'Hiroshima',
    lat: 34.39389, lon: 132.45247, raio: 50, wiki: "Children's Peace Monument",
    texto: 'Este é o Monumento das Crianças pela Paz. Ele homenageia Sadako Sasaki, que tinha dois anos quando a bomba caiu e, aos doze, desenvolveu leucemia causada pela radiação. Inspirada na lenda de que quem dobra mil garças de papel tem um desejo realizado, ela dobrou garças no hospital até a sua morte, em 1955. Seus colegas de escola iniciaram uma campanha que arrecadou dinheiro no Japão inteiro para construir este monumento, inaugurado em 1958. No alto, a estátua de uma menina ergue uma garça dourada. Até hoje chegam aqui, todos os anos, milhões de garças de papel enviadas por crianças do mundo todo, expostas nas cabines ao redor.'
  },
  {
    id: 'cenotafio', nome: 'Cenotáfio e Chama da Paz', cidade: 'Hiroshima',
    lat: 34.39280, lon: 132.45250, raio: 50,
    texto: 'Este é o Cenotáfio das Vítimas da Bomba Atômica, em forma de arco, projetado por Kenzo Tange. Sob ele, uma arca de pedra guarda os nomes de todas as vítimas conhecidas, mais de trezentos e quarenta mil, e a lista cresce a cada ano. A inscrição diz: Descansem em paz, pois o erro não se repetirá. Repare no alinhamento: olhando através do arco, você vê a Chama da Paz e, ao fundo, a Cúpula da Bomba Atômica. A Chama da Paz arde desde 1964 e só será apagada quando não existir mais nenhuma arma nuclear no mundo. Parte do fogo usado para acendê-la veio da chama eterna do monte Misen, em Miyajima.'
  },
  {
    id: 'museupaz', nome: 'Museu Memorial da Paz', cidade: 'Hiroshima',
    lat: 34.39150, lon: 132.45200, raio: 70, wiki: 'Hiroshima Peace Memorial Museum',
    texto: 'Este é o Museu Memorial da Paz de Hiroshima, aberto em 1955 e também projetado por Kenzo Tange. O acervo reúne objetos das vítimas, como roupas, relógios parados às oito e quinze e um triciclo de criança, além de fotografias e relatos de sobreviventes, os hibakusha. É uma visita impactante; reserve pelo menos uma hora e meia. Há audioguias em vários idiomas.'
  },
  {
    id: 'okonomimura', nome: 'Okonomimura', cidade: 'Hiroshima',
    lat: 34.39250, lon: 132.46180, raio: 60,
    texto: 'Aqui é o Okonomimura, um prédio com mais de vinte balcões de okonomiyaki espalhados por três andares. O okonomiyaki de Hiroshima é diferente do de Osaka: em vez de misturar tudo, os ingredientes são empilhados em camadas na chapa, com massa fina, muito repolho, broto de feijão, carne de porco, macarrão e ovo, e tudo coberto por um molho escuro e adocicado. O prato se espalhou no pós-guerra, quando era uma refeição barata e farta. Sente-se no balcão para ver o preparo de perto e coma direto da chapa, com a pequena espátula.'
  },
  {
    id: 'hiroshimajo', nome: 'Castelo de Hiroshima', cidade: 'Hiroshima',
    lat: 34.40270, lon: 132.45950, raio: 200, wiki: 'Hiroshima Castle',
    texto: 'Este é o Castelo de Hiroshima, também chamado de Castelo da Carpa. Ele foi construído no fim do século dezesseis pelo senhor feudal Mōri Terumoto, que fundou a cidade ao seu redor. A torre original resistiu por mais de três séculos, mas foi destruída pela bomba atômica em 1945. A atual é uma reconstrução de 1958, que funcionava como museu da história dos samurais e da cidade; estava previsto o seu fechamento ao público em 2026 por questões de segurança contra terremotos, mas os jardins e as muralhas continuam abertos. Nos jardins, procure as árvores que sobreviveram à bomba: elas têm placas e são chamadas de árvores hibaku.'
  },

  // ---------------- Miyajima ----------------
  {
    id: 'itsukushima', nome: 'Torii flutuante de Itsukushima', cidade: 'Miyajima',
    lat: 34.29620, lon: 132.31960, raio: 250, wiki: 'Itsukushima Shrine',
    texto: 'À sua frente, o grande torii do Santuário de Itsukushima, um dos cenários mais famosos do Japão. O portal tem cerca de dezesseis metros de altura e não está enterrado no fundo do mar: fica de pé apenas pelo próprio peso, de cerca de sessenta toneladas. Com a maré alta, parece flutuar sobre a água; com a maré baixa, é possível caminhar até ele pela areia. O santuário também foi construído sobre a água, porque a ilha inteira era considerada sagrada e as pessoas comuns não podiam pisar nela. Sua forma atual vem do século doze, do tempo de Taira no Kiyomori. É Patrimônio Mundial da UNESCO desde 1996. Confira a tábua de marés do dia para ver as duas versões.'
  },
  {
    id: 'omotesando', nome: 'Omotesandō de Miyajima', cidade: 'Miyajima',
    lat: 34.29830, lon: 132.32180, raio: 100,
    texto: 'Esta é a Omotesandō, a rua comercial que leva do porto ao santuário. O doce típico é o momiji manjū, um bolinho em forma de folha de bordo, recheado de feijão doce, creme ou chocolate; muitas lojas fazem na hora, à vista. Vale provar também as ostras grelhadas, já que Hiroshima é a maior produtora de ostras do Japão, e o anago-meshi, enguia-do-mar sobre arroz. Repare na enorme colher de arroz de madeira, a shakushi, de quase oito metros: dizem que um monge de Miyajima inventou esse tipo de colher, que virou símbolo da ilha.'
  },
  {
    id: 'daishoin', nome: 'Templo Daishō-in', cidade: 'Miyajima',
    lat: 34.29380, lon: 132.32030, raio: 120, wiki: 'Daishō-in',
    texto: 'Este é o Daishō-in, o templo mais antigo de Miyajima, ligado ao monge Kūkai, que, segundo a tradição, o fundou em 806. Ao subir a escadaria, gire os cilindros de metal no corrimão: cada um traz um texto sagrado budista gravado, e girá-los equivale a recitá-lo. Pelo caminho há centenas de pequenas estátuas de discípulos de Buda, cada uma com uma expressão diferente, muitas com gorrinhos de tricô. Dizem que, entre elas, sempre há uma parecida com alguém que você conhece. O templo é bem menos cheio que o santuário e muito fotogênico.'
  },
  {
    id: 'misen', nome: 'Monte Misen', cidade: 'Miyajima',
    lat: 34.27940, lon: 132.31960, raio: 300, wiki: 'Mount Misen',
    texto: 'Você está no monte Misen, o ponto mais alto de Miyajima, com quinhentos e trinta e cinco metros. A montanha é sagrada desde que o monge Kūkai, fundador da escola budista Shingon, meditou aqui no ano de 806, segundo a tradição. No salão Reikadō arde a chama eterna, que, conta-se, está acesa há mais de mil e duzentos anos, desde o tempo de Kūkai. Parte do fogo da Chama da Paz, em Hiroshima, foi trazida daqui. Do alto, a vista do mar interior de Seto, salpicado de ilhas, é uma das mais bonitas do Japão. Cuidado com os macacos e os cervos pelo caminho.'
  }
];
