// Lugares do roteiro curado.
// Cada lugar: id (único), nome, cidade, lat, lon, raio (metros para disparar a narração),
// texto (versão adulto) e criancas (versão para os filhos).
// Para acrescentar um lugar novo, copie um bloco e ajuste os campos.

window.LUGARES = [
  // ---------------- Tóquio ----------------
  {
    id: 'kaminarimon', nome: 'Kaminarimon, o Portão do Trovão', cidade: 'Tóquio',
    lat: 35.71106, lon: 139.79635, raio: 60,
    texto: 'Você está diante do Kaminarimon, o Portão do Trovão, a entrada principal do templo Sensō-ji. A enorme lanterna vermelha no centro pesa cerca de setecentos quilos. Dos lados ficam as estátuas de Fūjin, o deus do vento, e Raijin, o deus do trovão, protetores do templo. O portão foi destruído por um incêndio em 1865, e a versão atual é de 1960, doada por Kōnosuke Matsushita, fundador da Panasonic. Daqui começa a Nakamise-dōri, uma rua de cerca de duzentos e cinquenta metros com lojinhas de doces tradicionais e lembranças. Vale provar o ningyō-yaki, bolinhos recheados de feijão doce, e o kaminari-okoshi, um crocante de arroz que é a especialidade do bairro.',
    criancas: 'Olha só que lanterna gigante! Ela pesa mais que dez adultos juntos. Esse é o Portão do Trovão. Dos lados ficam dois guardiões com cara de bravos: um é o deus do vento, que carrega um saco cheio de vento nas costas, e o outro é o deus do trovão, que toca tambores para fazer barulho de tempestade. Tentem descobrir quem é quem! Depois do portão vem uma rua cheia de lojinhas de doces.'
  },
  {
    id: 'sensoji', nome: 'Templo Sensō-ji', cidade: 'Tóquio',
    lat: 35.71482, lon: 139.79676, raio: 90,
    texto: 'Este é o Sensō-ji, o templo budista mais antigo de Tóquio. Conta a lenda que, no ano de 628, dois irmãos pescadores encontraram no rio Sumida uma pequena estátua de Kannon, a deusa da misericórdia. Eles devolveram a estátua ao rio várias vezes, e ela sempre voltava para a rede. O templo foi construído para guardá-la, e a estátua nunca é mostrada ao público. Antes do salão principal fica um grande incensário: as pessoas puxam a fumaça com as mãos para o corpo, porque se acredita que ela traz saúde. Ao lado ficam as omikuji, tirinhas de papel com a sorte. Se a sua sorte vier ruim, o costume é amarrá-la no suporte de metal e deixá-la no templo. Quase tudo aqui foi destruído pelos bombardeios de 1945 e reconstruído depois da guerra, incluindo o salão principal e o pagode de cinco andares.',
    criancas: 'Este é o templo mais antigo de Tóquio, com quase mil e quatrocentos anos! A história conta que dois irmãos pescadores pegaram na rede uma estatueta. Eles jogaram de volta na água, mas ela sempre voltava para a rede. Então construíram este templo para ela. Estão vendo aquele caldeirão grande soltando fumaça? As pessoas puxam a fumaça para a cabeça porque acreditam que ela dá saúde e deixa a gente mais inteligente. Experimentem também tirar um papelzinho da sorte!'
  },
  {
    id: 'skytree', nome: 'Tokyo Skytree', cidade: 'Tóquio',
    lat: 35.71006, lon: 139.81072, raio: 250,
    texto: 'À vista, a Tokyo Skytree, a torre mais alta do mundo, com seiscentos e trinta e quatro metros. A altura não foi escolhida por acaso: em japonês, os números seis, três e quatro podem ser lidos como mu, sa e shi, que lembram Musashi, o nome antigo da região de Tóquio. Inaugurada em 2012, ela transmite sinais de televisão e rádio e foi projetada para resistir a terremotos com uma ideia tirada dos pagodes antigos: um pilar central de concreto, separado da estrutura externa, ajuda a amortecer o balanço. Os mirantes ficam a trezentos e cinquenta e a quatrocentos e cinquenta metros de altura. Em dias claros, dá para ver o Monte Fuji.',
    criancas: 'Olhem para cima! Essa é a Tokyo Skytree, a torre mais alta do mundo. Ela tem seiscentos e trinta e quatro metros, é como empilhar mais de duzentos andares. O elevador sobe até o primeiro mirante em menos de um minuto! Lá de cima, as pessoas aqui embaixo parecem formiguinhas, e em dia de céu limpo dá para ver o Monte Fuji.'
  },
  {
    id: 'meiji', nome: 'Santuário Meiji', cidade: 'Tóquio',
    lat: 35.6697, lon: 139.7013, raio: 150,
    texto: 'Você está entrando no Santuário Meiji, o Meiji Jingū, dedicado ao imperador Meiji e à imperatriz Shōken. Meiji governou de 1867 a 1912 e conduziu a modernização do Japão, abrindo o país ao Ocidente. O santuário foi inaugurado em 1920, destruído nos bombardeios de 1945 e reconstruído em 1958. A floresta ao redor parece natural, mas foi plantada: cerca de cem mil árvores foram doadas por pessoas de todo o Japão. No caminho você verá uma parede de barris de saquê oferecidos aos deuses e, do outro lado, barris de vinho da Borgonha, um símbolo da abertura do imperador ao Ocidente. Antes de rezar, os japoneses purificam as mãos e a boca na fonte de água. Diante do santuário, o ritual é: duas reverências, duas palmas e mais uma reverência.',
    criancas: 'Bem-vindos a uma floresta no meio da cidade! Essas árvores foram plantadas há mais de cem anos por gente do Japão inteiro: foram cem mil árvores. Aqui fica um santuário. Para cumprimentar os deuses, as pessoas fazem assim: se curvam duas vezes, batem palmas duas vezes e se curvam mais uma vez. Que tal tentar? E procurem pelo caminho a pilha gigante de barris coloridos.'
  },
  {
    id: 'hachiko', nome: 'Estátua de Hachikō', cidade: 'Tóquio',
    lat: 35.65910, lon: 139.70060, raio: 40,
    texto: 'Esta é a estátua de Hachikō, o cão mais famoso do Japão. Hachikō era um cão da raça akita que, todas as tardes, esperava aqui na estação de Shibuya o seu dono, o professor Hidesaburō Ueno, que voltava da universidade. Em 1925 o professor morreu de repente, no trabalho, e nunca mais voltou. Mesmo assim, Hachikō continuou vindo à estação todos os dias, por quase dez anos, até morrer em 1935. A história comoveu o país, e a primeira estátua foi feita em 1934, com o próprio Hachikō ainda vivo. Ela foi derretida durante a guerra para aproveitar o metal, e a atual é de 1948. Hoje é o ponto de encontro mais popular de Tóquio.',
    criancas: 'Esse cachorro de bronze se chama Hachikō. Ele era muito amigo do seu dono, um professor, e todo dia vinha aqui na estação esperar ele voltar do trabalho. Um dia o professor morreu, e não voltou mais. Mas Hachikō continuou vindo, todos os dias, durante quase dez anos! Por isso ele virou o símbolo da lealdade no Japão. Tem até um filme sobre ele, chamado Sempre ao Seu Lado.'
  },
  {
    id: 'shibuya', nome: 'Cruzamento de Shibuya', cidade: 'Tóquio',
    lat: 35.65949, lon: 139.70051, raio: 50,
    texto: 'Este é o cruzamento de Shibuya, um dos mais movimentados do mundo. Quando os semáforos de pedestres abrem, todos os carros param ao mesmo tempo e as pessoas atravessam em todas as direções, inclusive na diagonal. Em horários de pico, estima-se que até três mil pessoas atravessem a cada sinal verde. Apesar da multidão, quase ninguém esbarra em ninguém. Para ver de cima, há mirantes nos prédios ao redor, como o Shibuya Sky, no topo do edifício Shibuya Scramble Square.',
    criancas: 'Preparem-se! Quando o sinal ficar verde, gente de todos os lados vai atravessar ao mesmo tempo, até na diagonal, em xis. Podem passar umas três mil pessoas de uma vez! Segurem a mão do papai ou da mamãe e vamos atravessar juntos. Desafio: contem quantas mochilas coloridas vocês veem no caminho.'
  },
  {
    id: 'tokyotower', nome: 'Torre de Tóquio', cidade: 'Tóquio',
    lat: 35.65858, lon: 139.74543, raio: 200,
    texto: 'Esta é a Torre de Tóquio, inaugurada em 1958, com trezentos e trinta e três metros, um pouco mais alta que a Torre Eiffel, na qual foi inspirada. As cores branca e laranja seguem as normas de segurança da aviação. Por mais de cinquenta anos ela foi a principal antena de televisão da cidade e a estrutura mais alta do Japão, até a construção da Skytree. É um símbolo da reconstrução do país depois da guerra: parte do aço veio de tanques americanos desmontados, usados na Guerra da Coreia.',
    criancas: 'Essa torre laranja e branca parece a Torre Eiffel de Paris, não é? Ela foi inspirada nela, mas é um pouquinho mais alta. É pintada de laranja e branco para os aviões enxergarem bem. E tem até mascotes: dois irmãos chamados Noppon.'
  },

  // ---------------- Quioto ----------------
  {
    id: 'fushimi', nome: 'Fushimi Inari Taisha', cidade: 'Quioto',
    lat: 34.96714, lon: 135.77267, raio: 150,
    texto: 'Bem-vindo ao Fushimi Inari Taisha, o santuário principal de Inari, a divindade do arroz, da fertilidade e da prosperidade nos negócios. Ele é a sede de cerca de trinta mil santuários de Inari espalhados pelo Japão, e suas origens remontam ao ano de 711. O caminho que sobe o monte Inari é coberto por milhares de portais torii vermelho-alaranjados. Cada um foi doado por uma empresa ou pessoa, e o nome do doador e a data estão escritos na parte de trás. As estátuas de raposas são as mensageiras de Inari, e muitas carregam na boca uma chave, que representa o celeiro de arroz. A trilha completa até o topo, a duzentos e trinta e três metros, leva de duas a três horas, ida e volta. Se não quiser ir até o fim, o cruzamento de Yotsutsuji, mais ou menos na metade, tem uma bela vista de Quioto.',
    criancas: 'Uau, quantos portões laranja! São milhares, formando um túnel montanha acima. Cada portão foi um presente de alguém que pediu sorte ou agradeceu. Fiquem de olho nas raposas de pedra: elas são as mensageiras do deus do arroz. Algumas seguram uma chave na boca, outras uma bolinha. Quem achar mais raposas até a próxima parada ganha!'
  },
  {
    id: 'kiyomizu', nome: 'Templo Kiyomizu-dera', cidade: 'Quioto',
    lat: 34.99485, lon: 135.78502, raio: 150,
    texto: 'Este é o Kiyomizu-dera, o Templo da Água Pura, fundado em 778. Os edifícios atuais foram reconstruídos em 1633. O destaque é a grande varanda de madeira do salão principal, a cerca de treze metros de altura, sustentada por enormes pilares encaixados sem o uso de pregos. Ela deu origem a uma expressão japonesa: pular da varanda do Kiyomizu significa tomar coragem para uma grande decisão, como quando dizemos jogar-se de cabeça. Lá embaixo fica a cachoeira Otowa, que dá nome ao templo. A água cai em três fios, associados à longevidade, ao amor e ao sucesso nos estudos. Diz a tradição que se deve beber de apenas um; beber dos três seria ganância. O templo faz parte do Patrimônio Mundial da UNESCO.',
    criancas: 'Esse templo fica pendurado na montanha, em cima de uma varanda gigante de madeira, alta como um prédio de quatro andares. E sabem o mais incrível? Ela foi montada como um quebra-cabeça, sem nenhum prego! Lá embaixo tem uma cachoeira com três biquinhas de água. Cada uma dá um tipo de sorte: vida longa, amor ou ir bem na escola. Mas atenção: só pode escolher uma!'
  },
  {
    id: 'kinkakuji', nome: 'Kinkaku-ji, o Pavilhão Dourado', cidade: 'Quioto',
    lat: 35.03937, lon: 135.72924, raio: 150,
    texto: 'Diante de você, o Kinkaku-ji, o Pavilhão Dourado. Os dois andares superiores são revestidos de folhas de ouro. Ele foi construído como casa de descanso do xogum Ashikaga Yoshimitsu, no fim do século catorze, e virou um templo zen após a sua morte, em 1408. Cada andar tem um estilo diferente: o primeiro, de palácio aristocrático; o segundo, de casa de samurai; e o terceiro, de templo zen. No telhado há uma fênix dourada. Em 1950, um jovem monge ateou fogo ao pavilhão, que foi completamente destruído; a reconstrução fiel foi concluída em 1955. O episódio inspirou o romance O Templo do Pavilhão Dourado, de Yukio Mishima. O reflexo no lago, chamado Lago Espelho, é a foto clássica de Quioto.',
    criancas: 'Olhem que brilho! Esse prédio é coberto de ouro de verdade, em folhas mais finas que um fio de cabelo. Ele foi a casa de um chefe dos samurais, há mais de seiscentos anos. Lá no topo do telhado tem um pássaro dourado, uma fênix. Conseguem ver? E olhem para o lago: o pavilhão aparece de cabeça para baixo, como num espelho.'
  },
  {
    id: 'arashiyama', nome: 'Floresta de bambus de Arashiyama', cidade: 'Quioto',
    lat: 35.01704, lon: 135.67133, raio: 150,
    texto: 'Você está entrando na floresta de bambus de Arashiyama, em Sagano. Os bambus passam de vinte metros de altura, e algumas espécies podem crescer quase um metro em um único dia. Pare um instante e escute: o som do vento nas folhas foi escolhido pelo Ministério do Meio Ambiente do Japão como uma das cem paisagens sonoras do país que merecem ser preservadas. Na cultura japonesa, o bambu simboliza força e flexibilidade, porque se curva com o vento sem quebrar. Pertinho daqui fica o templo Tenryū-ji, também Patrimônio Mundial, com um jardim zen do século catorze. Dica: a floresta é bem mais tranquila logo cedo pela manhã.',
    criancas: 'Agora fiquem bem quietinhos e escutem... Ouviram o barulho do vento nos bambus? É um som tão bonito que o governo do Japão decidiu proteger, como se fosse um tesouro. Esses bambus são mais altos que um prédio de seis andares, e alguns crescem quase um metro num dia só! Se vocês crescessem assim, em uma semana seriam mais altos que a casa!'
  },

  // ---------------- Nara ----------------
  {
    id: 'todaiji', nome: 'Tōdai-ji e o Grande Buda', cidade: 'Nara',
    lat: 34.68895, lon: 135.83986, raio: 120,
    texto: 'Este é o Tōdai-ji e, lá dentro, o Grande Buda de Nara, uma estátua de bronze com cerca de quinze metros de altura. Ela representa o Buda Vairocana, foi encomendada pelo imperador Shōmu e consagrada em 752. O salão que a abriga, o Daibutsuden, é um dos maiores edifícios de madeira do mundo, e mesmo assim a versão atual, de 1709, tem só cerca de dois terços do tamanho do original. Atrás do Buda há um pilar de madeira com um buraco na base, do tamanho de uma narina da estátua. Dizem que quem passa por ele terá boa sorte e iluminação. No portão de entrada, o Nandaimon, repare nos dois guardiões de madeira, com mais de oito metros, esculpidos em 1203 pelos mestres Unkei e Kaikei.',
    criancas: 'Aqui dentro mora um Buda gigante de bronze, da altura de um prédio de cinco andares! A palma da mão dele é maior que uma pessoa adulta. Lá atrás tem um pilar com um buraco do tamanho do nariz do Buda. Quem passa por dentro dele ganha sorte, e quase só as crianças cabem! Se estiver liberado, vocês topam o desafio?'
  },
  {
    id: 'naraparque', nome: 'Parque de Nara e os cervos', cidade: 'Nara',
    lat: 34.68515, lon: 135.84300, raio: 300,
    texto: 'Você está no Parque de Nara, onde vivem mais de mil cervos soltos. Segundo a tradição, um deus do santuário Kasuga Taisha chegou a Nara montado num cervo branco, e desde então os cervos são considerados mensageiros divinos. Hoje são protegidos como Monumento Natural Nacional. Muitos aprenderam a fazer uma reverência com a cabeça para pedir os biscoitos shika senbei, vendidos nas barraquinhas. Cuidado: eles podem ficar insistentes, dar cabeçadas e mordiscar papéis e roupas. Mostre as mãos vazias quando os biscoitos acabarem e não dê outros alimentos.',
    criancas: 'Cervos! Eles andam soltos por todo o parque, são mais de mil. Aqui eles são considerados mensageiros dos deuses. Se vocês fizerem uma reverência com a cabeça, muitos fazem igual, de volta! Para dar biscoito, segurem firme e entreguem um de cada vez. Quando acabar, mostrem as mãos vazias, assim eles entendem. E cuidado com o mapa e os papéis: eles adoram comer papel!'
  },

  // ---------------- Osaka ----------------
  {
    id: 'osakajo', nome: 'Castelo de Osaka', cidade: 'Osaka',
    lat: 34.68737, lon: 135.52589, raio: 200,
    texto: 'Este é o Castelo de Osaka, construído a partir de 1583 por Toyotomi Hideyoshi, o líder que unificou o Japão no fim do período das guerras civis. O castelo original foi destruído em 1615, quando o clã Tokugawa derrotou os herdeiros de Hideyoshi, e depois foi reconstruído e destruído outras vezes. A torre principal atual é de 1931, feita em concreto armado, e por dentro funciona como museu, com um mirante no oitavo andar. Repare no tamanho das pedras das muralhas: algumas pesam mais de cem toneladas e foram trazidas de longe, sem máquinas modernas. Os peixes dourados no telhado são shachihoko, criaturas míticas que, segundo a crença, protegiam o castelo contra incêndios.',
    criancas: 'Um castelo de verdade dos samurais! Lá no topo do telhado tem peixes dourados com cara de tigre: são os shachihoko, e diziam que eles protegiam o castelo do fogo, porque soltavam água pela boca. Olhem também as pedras do muro: tem pedra maior que um ônibus! Imaginem carregar isso sem guindaste!'
  },
  {
    id: 'dotonbori', nome: 'Dōtonbori', cidade: 'Osaka',
    lat: 34.66884, lon: 135.50124, raio: 120,
    texto: 'Você está em Dōtonbori, o coração da vida noturna e da comida de rua de Osaka. O canal foi aberto no início do século dezessete por iniciativa de Yasui Dōton, que deu nome ao bairro, e a região virou um centro de teatros kabuki e de bonecos. Osaka tem fama de ser a cozinha do Japão, e existe até uma palavra local, kuidaore, algo como comer até falir. Experimente o takoyaki, bolinhos com pedaços de polvo, e o okonomiyaki, uma panqueca salgada feita na chapa. O painel luminoso do corredor da Glico, de braços erguidos, está aqui desde 1935 e é a foto obrigatória da ponte Ebisubashi.',
    criancas: 'Que lugar colorido! Tem um caranguejo gigante que mexe as patas e o famoso corredor da Glico, com os braços para cima. Façam a mesma pose para a foto! Aqui é o lugar para provar takoyaki: bolinhas de massa com pedacinhos de polvo dentro. Cuidado, que sai quentíssimo!'
  },

  // ---------------- Hiroshima e Miyajima ----------------
  {
    id: 'genbaku', nome: 'Cúpula da Bomba Atômica', cidade: 'Hiroshima',
    lat: 34.39549, lon: 132.45360, raio: 120,
    texto: 'Você está diante da Cúpula da Bomba Atômica, o Genbaku Dome. O prédio foi projetado pelo arquiteto tcheco Jan Letzel e inaugurado em 1915 como salão de exposições industriais da província. Em 6 de agosto de 1945, às oito e quinze da manhã, a primeira bomba atômica usada numa guerra explodiu a cerca de seiscentos metros de altura, quase sobre este ponto. Todos que estavam no prédio morreram, mas parte das paredes resistiu, justamente porque a explosão veio de cima. Estima-se que cerca de cento e quarenta mil pessoas tenham morrido até o fim de 1945. A ruína foi mantida exatamente como ficou e, em 1996, tornou-se Patrimônio Mundial da UNESCO, como lembrete da destruição causada pelas armas nucleares e um apelo pela paz.',
    criancas: 'Este prédio em ruínas é muito importante. Há muitos anos, durante uma guerra, uma bomba muito poderosa caiu sobre esta cidade e destruiu quase tudo. Este prédio ficou de pé, e os japoneses decidiram deixá-lo assim, do jeitinho que ficou, para que o mundo inteiro se lembre de que a guerra nunca mais deve acontecer. Hoje Hiroshima é conhecida como a Cidade da Paz. É um bom momento para ficar um minutinho em silêncio.'
  },
  {
    id: 'sadako', nome: 'Monumento das Crianças pela Paz', cidade: 'Hiroshima',
    lat: 34.39389, lon: 132.45247, raio: 50,
    texto: 'Este é o Monumento das Crianças pela Paz. Ele homenageia Sadako Sasaki, que tinha dois anos quando a bomba caiu e, aos doze, desenvolveu leucemia causada pela radiação. Inspirada na lenda de que quem dobra mil garças de papel tem um desejo realizado, ela dobrou garças no hospital até a sua morte, em 1955. Seus colegas de escola iniciaram uma campanha que arrecadou dinheiro no Japão inteiro para construir este monumento, inaugurado em 1958. No alto, a estátua de uma menina ergue uma garça dourada. Até hoje chegam aqui, todos os anos, milhões de garças de papel enviadas por crianças do mundo todo, expostas nas cabines ao redor.',
    criancas: 'Este monumento foi feito para uma menina chamada Sadako. Ela ficou muito doente por causa da bomba e ouviu uma lenda: quem dobra mil garças de papel pode ter um desejo realizado. Então ela dobrou garças e mais garças, todos os dias. Depois, os amigos dela juntaram dinheiro para fazer este monumento. Crianças do mundo inteiro mandam garças de papel coloridas para cá. Que tal a gente aprender a dobrar uma garça e deixar aqui também?'
  },
  {
    id: 'itsukushima', nome: 'Torii flutuante de Itsukushima', cidade: 'Miyajima',
    lat: 34.29620, lon: 132.31960, raio: 250,
    texto: 'À sua frente, o grande torii do Santuário de Itsukushima, um dos cenários mais famosos do Japão. O portal tem cerca de dezesseis metros de altura e não está enterrado no fundo do mar: fica de pé apenas pelo próprio peso, de cerca de sessenta toneladas. Com a maré alta, parece flutuar sobre a água; com a maré baixa, é possível caminhar até ele pela areia. O santuário também foi construído sobre a água, porque a ilha inteira era considerada sagrada e as pessoas comuns não podiam pisar nela. Sua forma atual vem do século doze, do tempo de Taira no Kiyomori. É Patrimônio Mundial da UNESCO desde 1996. Confira a tábua de marés do dia para ver as duas versões.',
    criancas: 'Olhem o portal gigante no meio do mar! Quando a maré está alta, parece que ele está flutuando. E quando a maré baixa, dá para ir andando até ele! Ele não tem nenhuma raiz enterrada: fica de pé só com o próprio peso, que é igual ao de uns dez elefantes. Aqui na ilha também tem cervos andando soltos, igual em Nara!'
  }
];
