/* KINTAL: tudo que muda no dia a dia fica aqui.
   Preços: piteira de vidro, cuia, adesivos, plaquinha e os 5% do kit vêm dos PDFs da marca.
   Os demais são sugestão e precisam ser confirmados antes de publicar. */

const CONFIG = {
  whatsapp: "",           // só números com DDI e DDD, ex.: 5541999999999. Vazio = o cliente escolhe o contato
  descontoKit: 0.05,      // desconto do kit
  minimoDesconto: 5       // a partir de quantas peças
};

/* Peças que entram no montador */
const PECAS = {
  cuia:       { nome: "Cuia de silicone",   preco: 40 },
  dichavador: { nome: "Dichavador de metal",preco: 45 },
  seda:       { nome: "Seda Kintal",        preco: 8 },
  seda2:      { nome: "Segunda seda",       preco: 8 },
  papel:      { nome: "Piteira de papel",   preco: 6 },
  slick:      { nome: "Slick de silicone",  preco: 12 },
  vidro:      { nome: "Piteira de vidro",   preco: 30 },
  tesoura:    { nome: "Tesoura dobrável",   preco: 25 },
  isqueiro:   { nome: "Isqueiro Kintal",    preco: 15 },
  adesivos:   { nome: "Pack de adesivos",   preco: 8 },
  portabeck:  { nome: "Porta-beck",         preco: 10 },
  cinzeiro:   { nome: "Cinzeiro da Iris",   preco: 59 },
  placa:      { nome: "Plaquinha de MDF",   preco: 12 }
};

const BASES = {
  estojo:  { nome: "Estojo",           preco: 35, frase: "Fecha com zíper, vai na mochila" },
  bandeja: { nome: "Bandeja de bambu", preco: 59, frase: "Gravada a laser, mora na mesa" },
  caixa:   { nome: "Caixa presente",   preco: 15, frase: "Pronta pra entregar na mão" }
};

/* base/esc = lado de fora · fundo = interior · a, b, c = peças · l = claro */
const ESTAMPAS = {
  kintal:   { nome: "Kintal",   base: "#1F7A7A", esc: "#125C5B", fundo: "#0F2A22", a: "#F0622C", b: "#E5AB42", c: "#2A9187", l: "#FFF0D0", d: "#0F2A22", icones: ["cadeira","sol","chinelos","folha","caramelo","casa","filtro-de-barro"] },
  faroeste: { nome: "Faroeste", base: "#A63D1F", esc: "#7F2B12", fundo: "#3A1A10", a: "#D9913A", b: "#F3E0B8", c: "#8A5A35", l: "#FFF0D0", d: "#3A1A10", icones: ["cacto","estrela","fosforos","sol","isqueiro"] },
  colorido: { nome: "Colorido", base: "#F0622C", esc: "#C9430F", fundo: "#14605F", a: "#E5AB42", b: "#F58E9C", c: "#A9B144", l: "#FFF0D0", d: "#4A1608", icones: ["pandeiro","paz","sol","copo-americano","vinil","chinelos"] },
  noite:    { nome: "Noite",    base: "#20262A", esc: "#3C464C", fundo: "#0E1113", a: "#66737A", b: "#E9E3D5", c: "#C2491C", l: "#F3E9D6", d: "#14181A", icones: ["lua","vinil","estrela","isqueiro","fumaca"] },
  mato:     { nome: "Mato",     base: "#8E9F63", esc: "#67783F", fundo: "#33421F", a: "#D9B27A", b: "#F3E9D6", c: "#B4552B", l: "#FFF6E0", d: "#26331A", icones: ["costela-de-adao","folha","filtro-de-barro","copo-americano"] }
};

/* cor da foto de cada peça em cada estampa (arquivos em img/kit) */
const VARIA = {
  kintal:   { cuia: "laranja", dichavador: "laranja", seda: "laranja", seda2: "creme",   isqueiro: "amarelo", slick: "verde" },
  faroeste: { cuia: "laranja", dichavador: "verde",   seda: "amarela", seda2: "creme",   isqueiro: "creme",   slick: "laranja" },
  colorido: { cuia: "rosa",    dichavador: "laranja", seda: "amarela", seda2: "laranja", isqueiro: "rosa",    slick: "rosa" },
  noite:    { cuia: "cinza",   dichavador: "cinza",   seda: "cinza",   seda2: "creme",   isqueiro: "creme",   slick: "cinza" },
  mato:     { cuia: "verde",   dichavador: "verde",   seda: "creme",   seda2: "amarela", isqueiro: "amarelo", slick: "verde" }
};

/* centro de cada encaixe na foto (1430 x 1100) e tamanho da peça */
const LUGAR = {
  estojo:  { cuia: [230,473,1], dichavador: [228,815,1], seda: [590,401,1.1], seda2: [590,509,1.06], papel: [498,622,.95], slick: [715,633,1], vidro: [540,738,.95], tesoura: [586,870,1.08], isqueiro: [902,530,1.04], adesivos: [872,850,1], portabeck: [1024,642,.98], cinzeiro: [1188,464,.9], placa: [1191,772,1.02] },
  bandeja: { cuia: [214,484,1.18], dichavador: [214,830,1.18], seda: [610,385,1.2], seda2: [610,499,1.14], papel: [518,630,1.06], slick: [753,646,1.2], vidro: [556,755,1.02], tesoura: [600,893,1.12], isqueiro: [937,536,1.2], adesivos: [916,884,1.05], portabeck: [1047,614,1], cinzeiro: [1218,472,1.06], placa: [1220,806,1.1] },
  noite:   { cuia: [224,496,1], dichavador: [228,845,1.06], seda: [599,425,1.14], seda2: [599,538,1.08], papel: [501,643,.86], slick: [732,664,1.12], vidro: [551,765,.97], tesoura: [572,913,1.02], isqueiro: [925,563,1.08], adesivos: [894,888,1.05], portabeck: [1041,673,.96], cinzeiro: [1201,495,.92], placa: [1204,804,1.1] }
};
/* etiqueta da frente, onde entra o nome */
const FRENTE = {
  estojo:  { img: "placa-colorido", x: 516, y: 108, l: 402, a: 155, cor: "#3A1208" },
  noite:   { img: "placa-noite",    x: 489, y: 111, l: 452, a: 173, cor: "#14181A" },
  caixa:   { img: "placa-colorido", x: 516, y: 86,  l: 402, a: 155, cor: "#0F2A22" },
  bandeja: { img: "placa-bandeja",  x: 488, y: 97,  l: 471, a: 170, cor: "#5A2C0E" }
};

const PERFIS = [
  { id: "roda",    icone: "cadeira",         cor: "#0F2A22", tinta: "#FFF0D0", nome: "Quem junta a roda",
    texto: "A casa vive cheia e a cadeira de plástico nunca sobra. Kit de mesa, com peça pra todo mundo usar.",
    kit: { base: "bandeja", estampa: "kintal", itens: ["cuia","dichavador","seda","seda2","papel","tesoura","isqueiro","cinzeiro","adesivos"] } },
  { id: "ladob",   icone: "vinil",           cor: "#E5AB42", tinta: "#0F2A22", nome: "Quem fica no lado B",
    texto: "Disco inteiro, luz baixa, celular longe. Vidro bom e poucas peças, escolhidas com calma.",
    kit: { base: "estojo", estampa: "noite", itens: ["seda","vidro","dichavador","slick","isqueiro","placa"] } },
  { id: "saida",   icone: "chinelos",        cor: "#F0622C", tinta: "#0F2A22", nome: "Quem tá de saída",
    texto: "Parque, praia, casa de amigo. O básico que cabe no estojo e não faz volume.",
    kit: { base: "estojo", estampa: "colorido", itens: ["seda","papel","isqueiro","portabeck","adesivos"] } },
  { id: "planta",  icone: "costela-de-adao", cor: "#FFF0D0", tinta: "#1F7A7A", nome: "Quem conversa com planta",
    texto: "Rega de manhã, poda no fim do dia. Tesoura afiada, bambu e tons de mato.",
    kit: { base: "bandeja", estampa: "mato", itens: ["seda","papel","tesoura","slick","dichavador","cuia"] } },
  { id: "chegou",  icone: "caramelo",        cor: "#1F7A7A", tinta: "#FFF0D0", nome: "Quem chegou agora",
    texto: "Primeiro kit, sem enrolação. Vem com um papel que mostra pra que serve cada peça.",
    kit: { base: "caixa", estampa: "kintal", itens: ["seda","papel","isqueiro","slick","adesivos"] } },
  { id: "coleciona", icone: "fosforos",      cor: "#A63D1F", tinta: "#FFF0D0", nome: "Quem coleciona",
    texto: "Guarda até a embalagem. Kit completo, estampa de faroeste e nome gravado em tudo.",
    kit: { base: "caixa", estampa: "faroeste", itens: ["cuia","dichavador","seda","seda2","papel","slick","vidro","tesoura","isqueiro","adesivos","portabeck","cinzeiro","placa"] } }
];

const CATEGORIAS = { tudo: "Tudo", kits: "Kits", seda: "Seda e piteira", mao: "Pra usar na mão", casa: "Pra casa", vestir: "Vestir e colar", presente: "Presente" };

/* foto = arquivo em img/ · peca = desenho · pers = aceita nome gravado · cores = opções */
const PRODUTOS = [
  { id: "camiseta", grande: 1, nome: "Camiseta Quintal", cat: "vestir", preco: 89, foto: "camiseta", pos: "50% 45%", cores: ["P","M","G","GG"], desc: "Verde noite, com o quintal inteiro nas costas: cadeira, sol, chinelo, caramelo." },
  { id: "isqueiro", foto2: "isqueiro-nome", nome: "Isqueiro Kintal", cat: "mao", preco: 15, foto: "isqueiros-cores", pos: "50% 50%", pers: 1, cores: ["Amarelo","Laranja","Creme","Rosa"], desc: "O item que some da roda. Com seu nome fica mais difícil alguém levar sem querer." },
  { id: "dichavador", foto2: "dichavadores-duo", nome: "Dichavador de metal", cat: "mao", preco: 45, foto: "dichavador-aberto", pos: "50% 50%", pers: 1, cores: ["Verde","Laranja"], desc: "Metal com quatro partes, borda serrilhada que não escapa da mão e o K na tampa." },
  { id: "seda", foto2: "sedas", nome: "Seda Kintal", cat: "seda", preco: 8, foto: "sedas-novas", pos: "50% 50%", cores: ["Laranja","Creme","Verde"], desc: "Seda com a embalagem ilustrada da casa. Três cores, os ícones do quintal em volta da logo." },
  { id: "vidro", nome: "Piteira de vidro", cat: "seda", preco: 30, foto: "piteiras", pos: "45% 50%", cores: ["Ponta creme","Ponta verde","Ponta âmbar"], desc: "Vidro reutilizável, fácil de lavar, com a ponta colorida." },
  { id: "cinzeiro", foto2: "cinzeiros-duo", nome: "Cinzeiro da Iris", cat: "casa", preco: 59, foto: "cinzeiros-esmalte", pos: "50% 50%", cores: ["Verde com borda amarela","Barro","Verde liso"], desc: "Peça autoral, feita pela Iris. Cada um sai um pouco diferente do outro." },
  { id: "bandeja", foto2: "bandejas", nome: "Bandeja de bambu com encaixes", cat: "casa", preco: 59, foto: "bandeja-nome", pos: "50% 50%", pers: 1, desc: "Um lugar pra cada peça, do dichavador à tesoura. Gravação a laser com o seu nome." },
  { id: "papel", nome: "Piteira de papel", cat: "seda", preco: 6, foto: "piteiras-papel", pos: "50% 50%", cores: ["Verde","Creme"], desc: "Bloquinho de papel firme, fácil de enrolar. Cabe junto da seda." },
  { id: "trio", largo: 1, nome: "Trio de isqueiros", cat: "presente", preco: 39, foto: "isqueiros", pos: "50% 48%", desc: "Os três modelos juntos: verde com a logo, creme estampado e laranja com o K. Um pra você, dois pra emprestar." },
  { id: "cuia", nome: "Cuia de silicone", cat: "mao", preco: 40, peca: "cuia", fundo: "#14605F", cores: ["Laranja","Verde","Mostarda"], desc: "Não quebra, não faz barulho e lava na pia." },
  { id: "caixa", foto2: "presente-nome", nome: "Caixa presente", cat: "presente", preco: 15, foto: "caixa-nome", pos: "50% 50%", pers: 1, desc: "Caixa verde com cordão e etiqueta pra escrever o nome de quem vai ganhar." },
  { id: "estojo", foto2: "estojos", nome: "Estojo Kintal", cat: "casa", preco: 35, foto: "estojo", pos: "50% 50%", pers: 1, cores: ["Laranja","Preto"], desc: "Fecha com zíper e já vem com o berço moldado: cada peça no seu encaixe, nada solto na mochila." },
  { id: "camiseta-preta", nome: "Camiseta Kintal preta", cat: "vestir", preco: 89, foto: "camiseta-preta", pos: "50% 60%", cores: ["P","M","G","GG"], desc: "Preta, com a logo no peito. Vai em qualquer lugar." },
  { id: "bong", grande: 1, foto2: "bong-novo", nome: "Bong de vidro", cat: "casa", preco: 149, foto: "bong", pos: "50% 50%", desc: "Base larga, vidro transparente e a logo subindo pelo tubo." },
  { id: "bandeja-reta", nome: "Bandeja de bambu retangular", cat: "casa", preco: 55, foto: "bandeja-reta", pos: "50% 50%", pers: 1, desc: "Área grande e lisa, boa pra gravar nome, frase ou desenho." },
  { id: "slick", nome: "Slick de silicone", cat: "mao", preco: 12, peca: "slick", fundo: "#1F7A7A", cores: ["Laranja e mostarda","Verde e creme","Sortido"], desc: "Potinho de silicone antiaderente com tampa. Várias combinações de cor." },
  { id: "adesivos", foto2: "adesivos", nome: "Pack de adesivos", cat: "vestir", preco: 8, foto: "adesivos-caderno", pos: "50% 50%", desc: "Os símbolos da Kintal pra colar no estojo, na garrafa ou no caderno." },
  { id: "tesoura", nome: "Tesoura dobrável", cat: "mao", preco: 25, peca: "tesoura", fundo: "#A63D1F", cores: ["Dourada","Metal","Plástico preto"], desc: "Dobra inteira e some no estojo. Ponta fina, corte limpo." },
  { id: "bone", largo: 1, nome: "Boné laranja", cat: "vestir", preco: 79, foto: "bone", pos: "40% 50%", desc: "Cinco gomos, aba reta e o K bordado na frente." },
  { id: "bone-verde", nome: "Boné verde", cat: "vestir", preco: 79, foto: "bone-verde", pos: "50% 45%", desc: "Aba curva, verde noite, com a logo bordada em relevo." },
  { id: "portabeck", nome: "Porta-beck", cat: "mao", preco: 10, peca: "portabeck", fundo: "#0F2A22", cores: ["Amarelo","Laranja","Verde","Preto"], desc: "Tubo com tampa de pressão. Guarda inteiro, segura o cheiro e não amassa no bolso." },
  { id: "placa", foto: "placa-nova", pos: "50% 50%", nome: "Plaquinha de MDF", cat: "casa", preco: 12, pers: 1, desc: "Plaquinha de parede com símbolo e nome gravados." },
  { id: "sacola", nome: "Sacola Kintal", cat: "presente", preco: 15, foto: "sacola", pos: "52% 50%", desc: "Papel firme e alça de cordão, pra entregar o presente do jeito certo." }
];
