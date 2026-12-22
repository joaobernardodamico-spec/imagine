/* KINTAL: tudo que muda no dia a dia fica aqui.
   Preços: piteira de vidro, cuia, adesivos, plaquinha e os 5% do kit vêm dos PDFs da marca.
   Os demais são sugestão e precisam ser confirmados antes de publicar. */

const CONFIG = {
  whatsapp: "",           // só números com DDI e DDD, ex.: 5541999999999. Vazio = o cliente escolhe o contato
  descontoKit: 0.05,      // desconto do kit
  minimoDesconto: 5       // a partir de quantas peças
};

/* Peças que entram no montador. x/y = lugar no kit */
const PECAS = {
  cuia:       { nome: "Cuia de silicone",   preco: 40, x: 122, y: 312 },
  dichavador: { nome: "Dichavador de metal",preco: 45, x: 122, y: 556 },
  seda:       { nome: "Seda Kintal",        preco: 8,  x: 372, y: 262 },
  seda2:      { nome: "Segunda seda",       preco: 8,  x: 372, y: 330 },
  papel:      { nome: "Piteira de papel",   preco: 6,  x: 310, y: 414 },
  slick:      { nome: "Slick de silicone",  preco: 12, x: 446, y: 426 },
  vidro:      { nome: "Piteira de vidro",   preco: 30, x: 338, y: 500 },
  tesoura:    { nome: "Tesoura dobrável",   preco: 25, x: 368, y: 602 },
  isqueiro:   { nome: "Isqueiro Kintal",    preco: 15, x: 584, y: 356 },
  adesivos:   { nome: "Pack de adesivos",   preco: 8,  x: 586, y: 588 },
  portabeck:  { nome: "Porta-beck",         preco: 10, x: 680, y: 440 },
  cinzeiro:   { nome: "Cinzeiro da Iris",   preco: 59, x: 782, y: 306 },
  placa:      { nome: "Plaquinha de MDF",   preco: 12, x: 790, y: 540 }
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
  { id: "isqueiro", nome: "Isqueiro Kintal", cat: "mao", preco: 15, foto: "isqueiros", pos: "38% 50%", pers: 1, cores: ["Verde com logo","Creme estampado","Laranja com K"], desc: "O item que some da roda. Com seu nome fica mais difícil alguém levar sem querer." },
  { id: "dichavador", foto2: "dichavadores", nome: "Dichavador de metal", cat: "mao", preco: 45, foto: "dichavadores-duo", pos: "50% 50%", pers: 1, cores: ["Verde","Laranja"], desc: "Metal com quatro partes, borda serrilhada que não escapa da mão e o K na tampa." },
  { id: "seda", nome: "Seda Kintal", cat: "seda", preco: 8, foto: "sedas", pos: "50% 45%", cores: ["Verde","Creme","Laranja"], desc: "Seda com a embalagem ilustrada da casa. Três cores, os ícones do quintal em volta da logo." },
  { id: "vidro", nome: "Piteira de vidro", cat: "seda", preco: 30, foto: "piteiras", pos: "45% 50%", cores: ["Ponta creme","Ponta verde","Ponta âmbar"], desc: "Vidro reutilizável, fácil de lavar, com a ponta colorida." },
  { id: "cinzeiro", foto2: "cinzeiro", nome: "Cinzeiro da Iris", cat: "casa", preco: 59, foto: "cinzeiros-duo", pos: "50% 50%", cores: ["Barro","Verde"], desc: "Peça autoral, feita pela Iris. Cada um sai um pouco diferente do outro." },
  { id: "bandeja", foto2: "bandeja-reta", nome: "Bandeja de bambu com encaixe", cat: "casa", preco: 59, foto: "bandeja", pos: "45% 50%", pers: 1, desc: "Bambu com área funda pra trabalhar e encaixe lateral. Gravação a laser com o seu nome." },
  { id: "papel", nome: "Piteira de papel", cat: "seda", preco: 6, foto: "piteiras-papel", pos: "50% 50%", cores: ["Verde","Creme"], desc: "Bloquinho de papel firme, fácil de enrolar. Cabe junto da seda." },
  { id: "trio", largo: 1, nome: "Trio de isqueiros", cat: "presente", preco: 39, foto: "isqueiros", pos: "50% 48%", desc: "Os três modelos juntos: verde com a logo, creme estampado e laranja com o K. Um pra você, dois pra emprestar." },
  { id: "cuia", nome: "Cuia de silicone", cat: "mao", preco: 40, peca: "cuia", estampa: "colorido", fundo: "#14605F", cores: ["Laranja","Verde","Mostarda"], desc: "Não quebra, não faz barulho e lava na pia." },
  { id: "caixa", nome: "Caixa presente", cat: "presente", preco: 15, foto: "kit-presente", pos: "50% 55%", pers: 1, desc: "A caixa estampada da casa, com etiqueta pra escrever o nome de quem vai ganhar." },
  { id: "bong", grande: 1, nome: "Bong de vidro", cat: "casa", preco: 149, foto: "bong", pos: "50% 50%", desc: "Base larga, vidro transparente e a logo subindo pelo tubo." },
  { id: "bandeja-reta", foto2: "bandeja", nome: "Bandeja de bambu retangular", cat: "casa", preco: 55, foto: "bandeja-reta", pos: "50% 50%", pers: 1, desc: "Área grande e lisa, boa pra gravar nome, frase ou desenho." },
  { id: "slick", nome: "Slick de silicone", cat: "mao", preco: 12, peca: "slick", estampa: "kintal", fundo: "#1F7A7A", cores: ["Laranja e mostarda","Verde e creme","Sortido"], desc: "Potinho de silicone antiaderente com tampa. Várias combinações de cor." },
  { id: "adesivos", nome: "Pack de adesivos", cat: "vestir", preco: 8, foto: "adesivos", pos: "46% 50%", desc: "Os símbolos da Kintal pra colar no estojo, na garrafa ou no caderno." },
  { id: "tesoura", nome: "Tesoura dobrável", cat: "mao", preco: 25, peca: "tesoura", estampa: "faroeste", fundo: "#A63D1F", cores: ["Metal","Plástico preto"], desc: "Dobra inteira e some no estojo. Ponta fina, corte limpo." },
  { id: "bone", largo: 1, nome: "Boné laranja", cat: "vestir", preco: 79, foto: "bone", pos: "40% 50%", desc: "Cinco gomos, aba reta e o K bordado na frente." },
  { id: "portabeck", nome: "Porta-beck", cat: "mao", preco: 10, peca: "portabeck", estampa: "kintal", fundo: "#0F2A22", cores: ["Laranja","Verde","Preto"], desc: "Tubo com tampa de pressão. Guarda inteiro, segura o cheiro e não amassa no bolso." },
  { id: "placa", nome: "Plaquinha de MDF", cat: "casa", preco: 12, peca: "placa", estampa: "mato", fundo: "#8E9F63", pers: 1, desc: "Plaquinha de parede com símbolo e nome gravados." },
  { id: "sacola", nome: "Sacola Kintal", cat: "presente", preco: 15, foto: "sacola", pos: "52% 50%", desc: "Papel firme e alça de cordão, pra entregar o presente do jeito certo." }
];
