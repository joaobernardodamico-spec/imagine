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

const DESENHO = {
  seda: e => `<rect x="-126" y="-28" width="252" height="56" rx="5" fill="${e.a}"/><path d="M-126 14h252v9a5 5 0 0 1-5 5h-242a5 5 0 0 1-5-5z" fill="#000" opacity=".16"/>${logo(0, -2, 104, e.l)}${ic(e.icones[0], -92, -2, 30, e.l)}${ic(e.icones[1], 92, -2, 30, e.l)}`,
  seda2: e => `<rect x="-126" y="-28" width="252" height="56" rx="5" fill="${e.l}"/><path d="M-126 14h252v9a5 5 0 0 1-5 5h-242a5 5 0 0 1-5-5z" fill="#000" opacity=".14"/>${logo(0, -2, 104, e.d)}${ic(e.icones[2], -92, -2, 30, e.a)}${ic(e.icones[3], 92, -2, 30, e.a)}`,
  papel: e => `<rect x="-64" y="-32" width="128" height="64" rx="4" fill="${e.b}"/><rect x="-64" y="-32" width="26" height="64" rx="4" fill="${e.d}" opacity=".85"/><use href="#k" x="-12" y="-24" width="50" height="50" fill="${e.d}"/>`,
  vidro: e => `<rect x="-94" y="-15" width="188" height="30" rx="11" fill="#D9EFE6" opacity=".82"/><rect x="-94" y="-17" width="30" height="34" rx="9" fill="${e.a}"/><path d="M-54-8H78" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/><circle cx="42" cy="3" r="5" fill="${e.a}" opacity=".6"/><circle cx="58" cy="-2" r="5" fill="${e.a}" opacity=".6"/>`,
  dichavador: e => `<circle r="80" fill="${e.a}"/><circle r="75" fill="none" stroke="#000" stroke-width="10" stroke-dasharray="4 5" opacity=".28"/><circle r="66" fill="${e.a}"/><path d="M-58-30A66 66 0 0 1 30-58" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/><use href="#k" x="-41" y="-40" width="82" height="82" fill="${e.l}"/>`,
  slick: e => `<circle r="50" fill="${e.b}"/><path d="M-50 0C-30-26-8 20 16-6S44-12 50 0A50 50 0 0 1-50 0" fill="${e.a}"/><circle r="36" fill="none" stroke="#000" stroke-width="4" opacity=".2"/><path d="M-26-24A36 36 0 0 1 6-35" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`,
  cuia: e => `<circle r="86" fill="${e.c}"/><path d="M-86 0A86 86 0 0 1 60-61C30-40 44-20 10-14S-40 26-86 0" fill="${e.b}"/><circle r="68" fill="#000" opacity=".22"/><circle cx="4" cy="6" r="58" fill="${e.c}"/><path d="M-50 20C-20 0 10 40 58 6A58 58 0 0 1-50 20" fill="${e.b}" opacity=".85"/><path d="M-72-30A78 78 0 0 1-30-72" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>`,
  tesoura: e => `<path d="M-6-8 112-34q8 0 2 6L6 12z" fill="#E4E3DA"/><path d="M-6 8 112 34q8 0 2-6L6-12z" fill="#BDBDB2"/><path d="M4 6-52 30M4-6-52-30" stroke="${e.b}" stroke-width="13" stroke-linecap="round"/><ellipse cx="-82" cy="-32" rx="34" ry="22" fill="none" stroke="${e.b}" stroke-width="12" transform="rotate(14 -82 -32)"/><ellipse cx="-82" cy="32" rx="34" ry="22" fill="none" stroke="${e.b}" stroke-width="12" transform="rotate(-14 -82 32)"/><circle r="7" fill="${e.d}"/>`,
  isqueiro: (e, n, f) => `<rect x="-26" y="-108" width="52" height="42" rx="5" fill="#C9C8BE"/><circle cx="-6" cy="-88" r="4" fill="#77766c"/><circle cx="8" cy="-88" r="4" fill="#77766c"/><path d="M8-108h22a6 6 0 0 1 6 6v18H8z" fill="${e.c}"/><rect x="-36" y="-72" width="72" height="182" rx="14" fill="${e.b}"/><path d="M-26-58v150" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>${n ? `<g transform="rotate(-90)">${nomeSVG(n, -18, 3, 150, 46, e.d, f)}</g>` : logo(3, 18, 150, e.d, -90)}`,
  portabeck: e => `<path d="M-19-136h38l-7 276a6 6 0 0 1-6 6h-12a6 6 0 0 1-6-6z" fill="${e.a}"/><rect x="-23" y="-150" width="46" height="46" rx="8" fill="${e.d}"/><rect x="-23" y="-150" width="46" height="46" rx="8" fill="${e.l}" opacity=".28"/><path d="M-10-94l4 208" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>`,
  adesivos: e => `<g transform="rotate(-9)"><rect x="-58" y="-66" width="88" height="88" rx="18" fill="#fff"/><rect x="-52" y="-60" width="76" height="76" rx="13" fill="${e.a}"/>${ic(e.icones[0], -14, -22, 54, e.l)}</g><circle cx="24" cy="30" r="46" fill="#fff"/><circle cx="24" cy="30" r="40" fill="${e.base}"/>${ic(e.icones[1], 24, 30, 54, e.l)}`,
  cinzeiro: e => `<circle r="80" fill="${e.c}"/><circle r="56" fill="#000" opacity=".28"/><circle cy="3" r="53" fill="${e.c}"/><g fill="#000" opacity=".3"><rect x="-9" y="-82" width="18" height="28" rx="8"/><rect x="-9" y="-82" width="18" height="28" rx="8" transform="rotate(120)"/><rect x="-9" y="-82" width="18" height="28" rx="8" transform="rotate(240)"/></g><use href="#k" x="-32" y="-28" width="64" height="64" fill="#000" opacity=".3"/><path d="M-66-22A70 70 0 0 1-34-61" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>`,
  placa: (e, n, f) => `<path d="M-24-76 0-112 24-76" fill="none" stroke="${e.l}" stroke-width="5"/><rect x="-66" y="-80" width="132" height="176" rx="12" fill="#D6A768"/><rect x="-57" y="-71" width="114" height="158" rx="7" fill="none" stroke="#6B3F1D" stroke-width="3"/>${ic(e.icones[0], 0, -14, 84, "#6B3F1D")}${nomeSVG(n || "Kintal", 0, 60, 100, 38, "#6B3F1D", f)}`
};

/* Sombra chapada: a mesma peça deslocada, só na silhueta */
const pecaSVG = (id, e, fundo) =>
  `<svg viewBox="-170 -170 340 340" aria-hidden="true">${fundo ? `<rect x="-170" y="-170" width="340" height="340" fill="${fundo}"/>` : ""}<g transform="scale(1.12)${id === "portabeck" ? " rotate(24) scale(.86)" : id === "tesoura" ? " rotate(-24) scale(1.1)" : id === "slick" ? " scale(1.9)" : id === "cuia" ? " scale(1.3)" : ""}"><g class="sombra" transform="translate(9 11)">${DESENHO[id](e)}</g>${DESENHO[id](e)}</g></svg>`;

function kitSVG(kit, vivo) {
  const e = ESTAMPAS[kit.estampa], tem = new Set(kit.itens), nome = (kit.nome || "").trim(), f = kit.fonte || "placa";
  const bambu = kit.base === "bandeja";
  const fora = bambu ? "#D9A562" : e.base, padrao = bambu ? "#A8713A" : e.esc, dentro = bambu ? "#C38B49" : e.fundo;
  let est = "";
  for (let l = 0; l < 3; l++) for (let c = 0; c < 13; c++) {
    const x = 62 + c * 66 + (l % 2 ? 0 : -8), y = 44 + l * 54;
    if (x > 272 && x < 628) continue;
    est += ic(e.icones[(c + l * 2) % e.icones.length], x, y, 40, padrao);
  }
  const r = { estojo: 54, bandeja: 34, caixa: 8 }[kit.base];
  let casco;
  if (kit.base === "estojo") casco = `<rect x="8" y="8" width="884" height="684" rx="${r}" fill="${fora}"/><rect x="18" y="18" width="864" height="664" rx="${r - 8}" fill="none" stroke="${e.l}" stroke-width="4" stroke-dasharray="9 7" opacity=".55"/><rect x="848" y="150" width="16" height="58" rx="8" fill="${e.b}"/>`;
  else if (bambu) casco = `<rect x="8" y="8" width="884" height="684" rx="${r}" fill="${fora}"/><path d="M8 90h884M8 184h884" stroke="#fff" stroke-width="3" opacity=".22"/>`;
  else casco = `<rect x="8" y="8" width="884" height="180" rx="${r}" fill="${fora}"/><rect x="8" y="196" width="884" height="496" rx="${r}" fill="${fora}"/>`;
  const placa = bambu
    ? `${nome ? nomeSVG(nome, 450, 98, 330, 108, "#6B3F1D", f) : logo(450, 98, 300, "#6B3F1D")}`
    : `<rect x="284" y="36" width="332" height="126" rx="10" fill="${e.l}"/>${nome ? nomeSVG(nome, 450, 99, 296, 104, e.d, f) : logo(450, 98, 262, e.d)}`;
  const pecas = Object.entries(PECAS).map(([id, p]) => {
    const on = tem.has(id), d = DESENHO[id](e, nome, f);
    return `<g transform="translate(${p.x} ${p.y})" class="vaga${on ? "" : " vazia"}" data-peca="${id}"${vivo ? ` role="button" tabindex="0" aria-pressed="${on}" aria-label="${p.nome}"` : ""}><g class="it"><g class="sombra" transform="translate(6 8)">${d}</g><g class="cor">${d}</g></g></g>`;
  }).join("");
  return `<svg viewBox="0 0 900 700" ${vivo ? 'role="group" aria-label="Seu kit visto de cima. Clique numa peça pra pôr ou tirar."' : 'aria-hidden="true"'}>${casco}${est}${placa}<rect x="28" y="206" width="844" height="466" rx="${Math.max(r - 18, 4)}" fill="${dentro}"/><path d="M${28 + Math.max(r - 18, 4)} 211H${872 - Math.max(r - 18, 4)}" stroke="#000" stroke-width="10" opacity=".22"/>${pecas}</svg>`;
}
