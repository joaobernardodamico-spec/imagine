/* Desenhos vetoriais das peças e do kit. Tudo recebe as cores da estampa. */
const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const ic = (id, x, y, t, cor, giro = 0) =>
  `<use href="#p-${id}" x="${x - t / 2}" y="${y - t / 2}" width="${t}" height="${t}" fill="${cor}"${giro ? ` transform="rotate(${giro} ${x} ${y})"` : ""}/>`;
const logo = (x, y, l, cor, giro = 0) => {
  const h = l * 567 / 1726;
  return `<use href="#logo" x="${x - l / 2}" y="${y - h / 2}" width="${l}" height="${h}" fill="${cor}"${giro ? ` transform="rotate(${giro} ${x} ${y})"` : ""}/>`;
};
const FONTES = { placa: "'Sofia Sans Extra Condensed',Impact,sans-serif", mao: "'Caveat Brush','Segoe Print',cursive" };
const nomeSVG = (txt, x, y, larg, tam, cor, fonte = "placa") => {
  const est = txt.length * tam * (fonte === "placa" ? .42 : .46);
  const t = Math.min(tam, tam * larg / Math.max(est, 1));
  return `<text x="${x}" y="${y + t * .34}" text-anchor="middle" font-size="${t.toFixed(1)}" font-weight="${fonte === "placa" ? 800 : 400}" style="font-family:${FONTES[fonte]}" fill="${cor}">${esc(txt)}</text>`;
};

/* Fotos recortadas das peças: [arquivo, largura, altura] em img/kit/ */
const FOTO = {
  cuia:       v => ["cuia-" + v.cuia, 284, 284],
  dichavador: v => ["dichavador-" + v.dichavador, ...{ laranja: [298, 310], verde: [294, 326], cinza: [304, 316] }[v.dichavador]],
  seda:       v => ["seda-" + v.seda, 393, 152],
  seda2:      v => ["seda-" + v.seda2, 393, 152],
  papel:      () => ["papel", 272, 204],
  slick:      v => ["slick-" + v.slick, 176, 176],
  vidro:      () => ["vidro", 358, 116],
  tesoura:    () => ["tesoura", 386, 250],
  isqueiro:   v => ["isqueiro-" + v.isqueiro, ...{ amarelo: [154, 368], creme: [164, 366], rosa: [166, 368] }[v.isqueiro]],
  portabeck:  () => ["portabeck", 138, 468],
  cinzeiro:   () => ["cinzeiro", 312, 324],
  placa:      () => ["placa", 236, 350]
};
const fotoSVG = (id, v, extra = "") => {
  const [f, l, a] = FOTO[id](v);
  return `<image href="img/kit/${f}.webp" x="${-l / 2}" y="${-a / 2}" width="${l}" height="${a}"${extra}/>`;
};
const adesivosSVG = e => `<g transform="rotate(-9)"><rect x="-58" y="-66" width="88" height="88" rx="18" fill="#fff"/><rect x="-52" y="-60" width="76" height="76" rx="13" fill="${e.a}"/>${ic(e.icones[0], -14, -22, 54, e.l)}</g><circle cx="24" cy="30" r="46" fill="#fff"/><circle cx="24" cy="30" r="40" fill="${e.base}"/>${ic(e.icones[1], 24, 30, 54, e.l)}`;
const TINTA_ISQ = { amarelo: "#14523F", creme: "#1D1D1B", rosa: "#FFF0D0" };
const MARROM = "#5A2C0E";

/* O que recebe o nome gravado. Sem nome, sai com a marca. */
const GRAVA = {
  isqueiro(kit) {
    const n = (kit.nome || "").trim(), cor = TINTA_ISQ[VARIA[kit.estampa].isqueiro];
    return n ? `<g transform="rotate(-90)">${nomeSVG(n, -30, 0, 205, 66, cor, kit.fonte)}</g>` : logo(0, 30, 205, cor, -90);
  },
  placa(kit) {
    const n = (kit.nome || "").trim();
    return ic(ESTAMPAS[kit.estampa].icones[0], 0, 0, 96, MARROM) + nomeSVG(n || "Kintal", 0, 82, 128, 46, MARROM, kit.fonte);
  },
  frente(kit) {
    const n = (kit.nome || "").trim(), F = FRENTE[kit.base === "estojo" && kit.estampa === "noite" ? "noite" : kit.base], cx = F.x + F.l / 2, cy = F.y + F.a / 2;
    if (!n && kit.base !== "caixa") return "";
    const escreve = (dy, cor) => n ? nomeSVG(n, cx, cy + dy, F.l - 56, 118, cor, kit.fonte) : logo(cx, cy, F.l - 76, cor);
    return `<image href="img/kit/${F.img}.webp" x="${F.x}" y="${F.y}" width="${F.l}" height="${F.a}" preserveAspectRatio="none"/>` + (kit.base === "bandeja" ? `<g opacity=".45">${escreve(2.5, "#FFE3B0")}</g>` : "") + escreve(0, F.cor);
  }
};

/* Peça solta, para os cards do catálogo */
const SOLTA = {
  cuia:      [["cuia-verde", 284, 284, 62, -74, .74, 0], ["cuia-laranja", 284, 284, -38, 40, 1, 0]],
  slick:     [["slick-verde", 176, 176, -66, -58, 1, 0], ["slick-rosa", 176, 176, 68, -34, 1, 0], ["slick-laranja", 176, 176, -8, 72, 1, 0]],
  tesoura:   [["tesoura", 386, 250, 0, 0, .84, -32]],
  portabeck: [["portabeck", 138, 468, 0, 0, .66, 28]]
};
const pecaSVG = (id, fundo) => `<svg viewBox="-170 -170 340 340" aria-hidden="true"><rect x="-170" y="-170" width="340" height="340" fill="${fundo}"/>${SOLTA[id].map(([f, l, a, x, y, s, g]) => `<image href="img/kit/${f}.webp" x="${-l / 2}" y="${-a / 2}" width="${l}" height="${a}" transform="translate(${x} ${y}) rotate(${g}) scale(${s})"/>`).join("")}</svg>`;

/* Colunas e linhas dos ícones estampados na aba */
const COLUNAS = [159, 263, 358, 450, 994, 1088, 1182, 1278], COLUNAS_BAMBU = [152, 243, 336, 428, 1004, 1098, 1186, 1276];

function kitSVG(kit, vivo) {
  const e = ESTAMPAS[kit.estampa], v = VARIA[kit.estampa], tem = new Set(kit.itens), { base, estampa } = kit;
  const deFabrica = base === "estojo" ? estampa === "colorido" || estampa === "noite" : base === "bandeja" && estampa === "kintal";
  const fundo = base === "caixa" ? "caixa" : base === "bandeja" && !deFabrica ? "bandeja" : `${base}-${estampa}`;
  let est = "";
  if (!deFabrica) {
    const linhas = base === "bandeja" ? [138, 226] : [118, 190, 262], t = base === "bandeja" ? 62 : 54;
    linhas.forEach((y, l) => (base === "bandeja" ? COLUNAS_BAMBU : COLUNAS).forEach((x, c) => est += ic(e.icones[(c + l * 3) % e.icones.length], x, y, t, base === "bandeja" ? MARROM : base === "caixa" ? e.l : e.esc)));
    est = `<g${base === "caixa" ? "" : ' class="carimbo"'} opacity="${base === "bandeja" ? .85 : base === "caixa" ? .5 : .9}">${est}</g>`;
  }
  const tampa = base === "caixa" ? `<rect x="34" y="34" width="1362" height="258" rx="12" fill="${e.base}" opacity=".78"/>` : "";
  const lugar = LUGAR[base === "estojo" && estampa === "noite" ? "noite" : base === "bandeja" ? "bandeja" : "estojo"];
  const pecas = Object.entries(PECAS).map(([id, p]) => {
    const on = tem.has(id); if (!on && !vivo) return "";
    const [x, y, s] = lugar[id], m = FOTO[id] ? FOTO[id](v) : ["", 190, 200];
    const arte = id === "adesivos" ? `<g transform="scale(1.4)"><g class="sombra" transform="translate(4 6)">${adesivosSVG(e)}</g>${adesivosSVG(e)}</g>`
      : fotoSVG(id, v) + (GRAVA[id] ? `<g data-grava="${id}">${GRAVA[id](kit)}</g>` : "");
    const toque = vivo ? `<rect class="toque" x="${24 - m[1] / 2}" y="${24 - m[2] / 2}" width="${m[1] - 48}" height="${m[2] - 48}" rx="16"/><g class="sinal"><circle r="25"/><path d="M-10 0H10M0-10V10"/></g>` : "";
    return `<g transform="translate(${x} ${y}) scale(${s})" class="vaga${on ? "" : " vazia"}" data-peca="${id}"${vivo ? ` role="button" tabindex="0" aria-pressed="${on}" aria-label="${p.nome}"` : ""}>${toque}<g class="it">${arte}</g></g>`;
  }).join("");
  return `<svg class="kit" viewBox="0 0 1430 1100" ${vivo ? 'role="group" aria-label="Seu kit visto de cima. Clique num encaixe pra pôr ou tirar a peça."' : 'aria-hidden="true"'}><image href="img/kit/${fundo}.webp" width="1430" height="1100"/>${tampa}${est}<g data-grava="frente">${GRAVA.frente(kit)}</g>${pecas}</svg>`;
}
/* Só desenha (e só baixa as fotos) quando o kit chega perto da tela */
const kitPreguica = kit => `<div class="espera" data-kit="${esc(JSON.stringify(kit))}"></div>`;
const olheiro = new IntersectionObserver(l => l.forEach(({ isIntersecting, target: t }) => {
  if (!isIntersecting) return;
  olheiro.unobserve(t); t.innerHTML = kitSVG(JSON.parse(t.dataset.kit)); t.classList.remove("espera");
}), { rootMargin: "500px" });
const acorda = raiz => raiz.querySelectorAll(".espera").forEach(t => olheiro.observe(t));
