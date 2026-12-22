{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const real = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const guarda = { ler(k, p) { try { return JSON.parse(localStorage.getItem(k)) ?? p; } catch { return p; } }, por(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Portão (18+) ---------- */
const portao = $("#portao"), pagina = $("#pagina");
if (guarda.ler("kintal-18", false)) portao.remove();
else {
  pagina.inert = true; document.documentElement.classList.add("trava");
  $("#entrar").focus({ preventScroll: true });
  $("#entrar").onclick = () => {
    guarda.por("kintal-18", true); pagina.inert = false; document.documentElement.classList.remove("trava");
    portao.classList.add("abre"); setTimeout(() => portao.remove(), calmo ? 0 : 1100);
  };
  $("#menor").onclick = () => {
    $("#portao-texto").innerHTML = "<h2>Então a gente se vê mais pra frente.</h2><p>A Kintal é só pra maiores de 18 anos.</p>";
  };
}

/* ---------- Preço do kit ---------- */
function contaKit(k) {
  const cheio = BASES[k.base].preco + k.itens.reduce((s, i) => s + PECAS[i].preco, 0);
  const tem = k.itens.length >= CONFIG.minimoDesconto;
  return { cheio, tem, total: tem ? Math.round(cheio * (1 - CONFIG.descontoKit) * 100) / 100 : cheio };
}

/* ---------- Montador ---------- */
let kit = guarda.ler("kintal-kit", null);
if (!kit || !BASES[kit.base] || !ESTAMPAS[kit.estampa] || !Array.isArray(kit.itens)) kit = { ...structuredClone(PERFIS[0].kit), nome: "", fonte: "placa" };
kit.itens = kit.itens.filter(i => PECAS[i]);
const palco = $("#palco"), campoNome = $("#nome-kit");
campoNome.value = kit.nome || "";

$("#op-base").innerHTML = Object.entries(BASES).map(([id, b]) => `<label><input type="radio" name="base" value="${id}"><span><b>${b.nome}</b><small>${b.frase}</small><i>${real(b.preco)}</i></span></label>`).join("");
$("#op-estampa").innerHTML = Object.entries(ESTAMPAS).map(([id, e]) => `<label><input type="radio" name="estampa" value="${id}"><span><svg viewBox="0 0 90 60" aria-hidden="true"><rect width="90" height="60" fill="${e.base}"/>${ic(e.icones[0], 24, 30, 32, e.l)}${ic(e.icones[1], 66, 30, 32, e.a === e.base ? e.b : e.a)}</svg>${e.nome}</span></label>`).join("");
$("#op-pecas").innerHTML = Object.entries(PECAS).map(([id, p]) => `<label><input type="checkbox" value="${id}"><span><b>${p.nome}</b><i>${real(p.preco)}</i></span></label>`).join("");

let perto = false; // o palco só baixa as fotos quando a pessoa chega nele
function desenhaKit() { if (perto) palco.innerHTML = kitSVG(kit, true); resumoKit(); }
function regrava() { $$("[data-grava]", palco).forEach(g => g.innerHTML = GRAVA[g.dataset.grava](kit)); resumoKit(); }
new IntersectionObserver((l, o) => { if (l.some(i => i.isIntersecting)) { o.disconnect(); perto = true; desenhaKit(); } }, { rootMargin: "700px" }).observe(palco);
function resumoKit() {
  const c = contaKit(kit), n = kit.itens.length, falta = CONFIG.minimoDesconto - n;
  $("#total-kit").textContent = real(c.total);
  $("#nota-kit").textContent = c.tem ? `${n} peças, já com 5% de desconto` : n ? `${n} ${n > 1 ? "peças" : "peça"}. Mais ${falta} e o kit ganha 5% off` : "Escolha pelo menos uma peça";
  $("#levar-kit").disabled = !n;
  $$("#op-base input").forEach(i => i.checked = i.value === kit.base);
  $$("#op-estampa input").forEach(i => i.checked = i.value === kit.estampa);
  $$("#op-fonte input").forEach(i => i.checked = i.value === (kit.fonte || "placa"));
  $$("#op-pecas input").forEach(i => i.checked = kit.itens.includes(i.value));
  guarda.por("kintal-kit", kit);
}
function alterna(id) {
  const on = !kit.itens.includes(id);
  kit.itens = on ? [...kit.itens, id] : kit.itens.filter(i => i !== id);
  const g = $(`[data-peca="${id}"]`, palco);
  if (g) { g.classList.toggle("vazia", !on); g.classList.toggle("cai", on); g.setAttribute("aria-pressed", on); }
  resumoKit();
}
palco.onclick = ev => { const g = ev.target.closest("[data-peca]"); if (g) alterna(g.dataset.peca); };
palco.onkeydown = ev => { const g = ev.target.closest("[data-peca]"); if (g && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); alterna(g.dataset.peca); } };
$("#op-pecas").onchange = ev => alterna(ev.target.value);
$("#op-base").onchange = ev => { kit.base = ev.target.value; desenhaKit(); };
$("#op-estampa").onchange = ev => { kit.estampa = ev.target.value; desenhaKit(); };
$("#op-fonte").onchange = ev => { kit.fonte = ev.target.value; regrava(); };
campoNome.oninput = () => { kit.nome = campoNome.value; regrava(); };
$("#sortear").onclick = () => {
  const um = o => { const k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
  let nova; do nova = um(ESTAMPAS); while (nova === kit.estampa);
  const ids = Object.keys(PECAS).filter(i => i !== "seda2").sort(() => Math.random() - .5).slice(0, 5 + Math.floor(Math.random() * 5));
  Object.assign(kit, { estampa: nova, base: um(BASES), itens: ids });
  desenhaKit();
  ids.forEach((id, i) => { const g = $(`[data-peca="${id}"]`, palco); g.style.setProperty("--d", i * 55 + "ms"); g.classList.add("cai"); });
};
$("#levar-kit").onclick = () => {
  const c = contaKit(kit);
  poeNaSacola({ nome: `Kit ${ESTAMPAS[kit.estampa].nome}`, preco: c.total, kit: structuredClone(kit),
    det: [BASES[kit.base].nome, kit.nome.trim() && `gravar "${kit.nome.trim()}" (${kit.fonte === "mao" ? "à mão" : "placa"})`, kit.itens.map(i => PECAS[i].nome).join(", ")].filter(Boolean).join(" · ") });
};
function usaPerfil(id) {
  const p = PERFIS.find(x => x.id === id);
  kit = { ...structuredClone(p.kit), nome: campoNome.value, fonte: kit.fonte || "placa" };
  desenhaKit(); $("#monte").scrollIntoView({ behavior: calmo ? "auto" : "smooth" });
}
desenhaKit();
$("#monta-presente").onclick = () => { kit.base = "caixa"; desenhaKit(); $("#monte").scrollIntoView({ behavior: calmo ? "auto" : "smooth" }); campoNome.focus({ preventScroll: true }); };

/* ---------- Perfis ---------- */
$("#lista-perfis").innerHTML = PERFIS.map(p => `<li style="--c:${p.cor};--t:${p.tinta}"><svg class="pic" viewBox="0 0 100 100" aria-hidden="true">${ic(p.icone, 50, 50, 100, "currentColor")}</svg><h3>${p.nome}</h3><p>${p.texto}</p><div class="mini">${kitPreguica(p.kit)}</div><button type="button" data-perfil="${p.id}">Abrir esse kit <span>${real(contaKit(p.kit).total)}</span></button></li>`).join("");
acorda($("#lista-perfis"));
$("#lista-perfis").onclick = ev => { const b = ev.target.closest("[data-perfil]"); if (b) usaPerfil(b.dataset.perfil); };

/* ---------- Catálogo ---------- */
const TODOS = [
  ...PRODUTOS,
  ...PERFIS.map(p => ({ id: "kit-" + p.id, nome: "Kit " + p.nome.replace(/^Quem /, "pra quem "), cat: "kits", preco: contaKit(p.kit).total, kit: p.kit, pers: 1, perfil: p.id, fundo: ESTAMPAS[p.kit.estampa].l, desc: p.texto }))
];
const temTam = p => p.cat === "vestir" && p.cores;
const filtro = { cat: "tudo", teto: 0, pers: false, busca: "", ordem: "casa" };
const limpo = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const imagem = (p, grande) => p.foto ? `<img src="img/${p.foto}.webp" alt="${esc(p.nome)}" loading="${grande ? "eager" : "lazy"}" style="object-position:${p.pos}">${p.foto2 && !grande ? `<img class="outra" src="img/${p.foto2}.webp" alt="" loading="lazy">` : ""}`
  : p.kit ? `<div class="arte" style="background:${p.fundo}">${grande ? kitSVG(p.kit) : kitPreguica(p.kit)}</div>` : `<div class="arte cheia">${pecaSVG(p.peca, p.fundo)}</div>`;

$("#cats").innerHTML = Object.entries(CATEGORIAS).map(([id, n]) => `<button type="button" data-cat="${id}">${n}</button>`).join("");
function mostra() {
  const q = limpo(filtro.busca.trim());
  let l = TODOS.filter(p => (filtro.cat === "tudo" || p.cat === filtro.cat) && (!filtro.teto || p.preco <= filtro.teto) && (!filtro.pers || p.pers) && (!q || limpo(p.nome + " " + p.desc + " " + CATEGORIAS[p.cat]).includes(q)));
  if (filtro.ordem === "menor") l.sort((a, b) => a.preco - b.preco);
  if (filtro.ordem === "maior") l.sort((a, b) => b.preco - a.preco);
  $$("#cats button").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === filtro.cat));
  $$("[data-teto]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.teto === filtro.teto));
  $("#so-pers").setAttribute("aria-pressed", filtro.pers);
  $("#conta").textContent = l.length === 1 ? "1 produto" : `${l.length} produtos`;
  $("#grade").innerHTML = l.length ? l.map(p => `<li class="${p.grande ? "grande" : p.largo ? "largo" : ""}"><button type="button" class="card" data-id="${p.id}"><span class="foto">${imagem(p)}${p.pers ? '<em>Dá pra personalizar</em>' : ""}</span><b>${p.nome}</b><span class="preco">${real(p.preco)}</span></button><button type="button" class="mais" data-mais="${p.id}" aria-label="${temTam(p) ? "Escolher tamanho:" : "Pôr na sacola:"} ${esc(p.nome)}">${temTam(p) ? "Escolher tamanho" : "Pôr na sacola"}</button></li>`).join("")
    : `<li class="nada"><p>Nada com esse filtro por aqui.</p><button type="button" class="bt" id="limpar">Limpar filtros</button></li>`;
  acorda($("#grade"));
}
$("#cats").onclick = ev => { const b = ev.target.closest("[data-cat]"); if (b) { filtro.cat = b.dataset.cat; mostra(); } };
$$("[data-teto]").forEach(b => b.onclick = () => { filtro.teto = filtro.teto === +b.dataset.teto ? 0 : +b.dataset.teto; mostra(); });
$("#so-pers").onclick = () => { filtro.pers = !filtro.pers; mostra(); };
$("#busca").oninput = ev => { filtro.busca = ev.target.value; mostra(); };
$("#ordem").onchange = ev => { filtro.ordem = ev.target.value; mostra(); };
$("#grade").onclick = ev => {
  if (ev.target.id === "limpar") { Object.assign(filtro, { cat: "tudo", teto: 0, pers: false, busca: "" }); $("#busca").value = ""; return mostra(); }
  const m = ev.target.closest("[data-mais]");
  if (m) {
    const p = TODOS.find(x => x.id === m.dataset.mais);
    if (temTam(p)) return abre(p.id);
    poeNaSacola({ nome: p.nome, preco: p.preco, prod: p.id, kit: p.kit ? { ...p.kit, nome: "" } : null, det: p.cores ? p.cores[0] : "" }, true);
    m.textContent = "Tá na sacola"; m.classList.add("ok"); clearTimeout(m.t); m.t = setTimeout(() => { m.textContent = "Pôr na sacola"; m.classList.remove("ok"); }, 1400);
    return;
  }
  const c = ev.target.closest("[data-id]"); if (c) abre(c.dataset.id);
};
mostra();

/* ---------- Produto ---------- */
const janela = $("#produto");
function abre(id) {
  const p = TODOS.find(x => x.id === id); if (!p) return;
  janela.innerHTML = `<button type="button" class="fecha" aria-label="Fechar">×</button><div class="foto">${imagem(p, true)}</div><form class="info">
    <h2>${p.nome}</h2><p class="preco">${real(p.preco)}</p><p>${p.desc}</p>
    ${p.kit ? `<p class="vem"><b>Vem com:</b> ${BASES[p.kit.base].nome.toLowerCase()}, ${p.kit.itens.map(i => PECAS[i].nome.toLowerCase()).join(", ")}.</p>` : ""}
    ${p.cores ? `<fieldset class="cores"><legend>${p.cat === "vestir" ? "Tamanho" : "Opção"}</legend>${p.cores.map((c, i) => `<label><input type="radio" name="cor" value="${c}"${i ? "" : " checked"}><span>${c}</span></label>`).join("")}</fieldset>` : ""}
    ${p.pers ? `<label class="campo" for="grava">Nome pra gravar (opcional)<input id="grava" name="grava" maxlength="14" autocomplete="off" placeholder="Até 14 letras"></label>` : ""}
    <div class="acoes"><button class="bt cheio">Pôr na sacola</button>${p.perfil ? `<button type="button" class="bt" data-mexer="${p.perfil}">Mexer nesse kit</button>` : ""}</div></form>`;
  janela.showModal();
  $(".fecha", janela).onclick = () => janela.close();
  const m = $("[data-mexer]", janela); if (m) m.onclick = () => { janela.close(); usaPerfil(m.dataset.mexer); };
  $("form", janela).onsubmit = ev => {
    ev.preventDefault(); const f = new FormData(ev.target), g = (f.get("grava") || "").trim();
    janela.close();
    poeNaSacola({ nome: p.nome, preco: p.preco, prod: p.id, kit: p.kit ? { ...p.kit, nome: g } : null, det: [f.get("cor"), g && `gravar "${g}"`].filter(Boolean).join(" · ") });
  };
}
document.addEventListener("click", ev => { const a = ev.target.closest("[data-abre]"); if (a) { ev.preventDefault(); abre(a.dataset.abre); } });
/* etiquetas de preço no quintal ilustrado */
$$(".cena [data-tag]").forEach(g => {
  if (innerWidth < 760 && g.dataset.abre === "camiseta-preta") return; // fora do recorte no celular
  const p = PRODUTOS.find(x => x.id === g.dataset.abre), [x, y] = g.dataset.tag.split(",").map(Number), t = innerWidth < 760 ? 32 : 23;
  const txt = `${p.nome.split(" ")[0]} ${real(p.preco).replace(",00", "")}`, w = txt.length * t * .54 + t * 1.2;
  $("#etiquetas").insertAdjacentHTML("beforeend", `<rect x="${x - w / 2}" y="${y - t * .85}" width="${w}" height="${t * 1.7}" rx="8" fill="#FFF8E9"/><text x="${x}" y="${y + t * .33}" text-anchor="middle" font-size="${t}" font-weight="600" fill="#0F2A22">${txt}</text>`);
});
$$(".cena [data-abre]").forEach(g => g.onkeydown = ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); abre(g.dataset.abre); } });

/* ---------- Sacola ---------- */
const sacola = $("#sacola");
let itens = guarda.ler("kintal-sacola", []); if (!Array.isArray(itens)) itens = [];
itens = itens.filter(i => (!i.prod || TODOS.some(p => p.id === i.prod)) && (!i.kit || (BASES[i.kit.base] && ESTAMPAS[i.kit.estampa])));
function poeNaSacola(n, quieto) {
  const igual = itens.find(i => i.nome === n.nome && i.det === n.det && i.preco === n.preco);
  igual ? igual.qtd++ : itens.push({ ...n, qtd: 1 });
  pintaSacola(); if (!quieto && !sacola.open) sacola.showModal();
}
function pintaSacola() {
  guarda.por("kintal-sacola", itens);
  const n = itens.reduce((s, i) => s + i.qtd, 0), total = itens.reduce((s, i) => s + i.qtd * i.preco, 0);
  $("#n-sacola").textContent = n; $("#n-sacola").hidden = !n;
  $("#lista-sacola").innerHTML = itens.length ? itens.map((i, x) => {
    const p = i.prod && TODOS.find(t => t.id === i.prod);
    return `<li><div class="mini">${i.kit ? kitSVG(i.kit) : p ? imagem(p) : ""}</div><div><b>${esc(i.nome)}</b><small>${esc(i.det || "")}</small><div class="qtd"><button type="button" data-q="-1" data-x="${x}" aria-label="Tirar um">−</button><span>${i.qtd}</span><button type="button" data-q="1" data-x="${x}" aria-label="Pôr mais um">+</button><strong>${real(i.preco * i.qtd)}</strong></div></div></li>`;
  }).join("") : `<li class="nada"><p>Sua sacola tá vazia. Que tal começar pelo kit?</p><a class="bt" href="#monte">Montar meu kit</a></li>`;
  $("#pe-sacola").hidden = !itens.length; $("#total-sacola").textContent = real(total);
  const msg = `Oi, Kintal! Quero fechar esse pedido:\n\n${itens.map(i => `${i.qtd}x ${i.nome}, ${real(i.preco * i.qtd)}${i.det ? `\n   ${i.det}` : ""}`).join("\n")}\n\nTotal: ${real(total)}`;
  $("#fechar-pedido").href = zap(msg);
}
const zap = m => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(m)}`;
$("#lista-sacola").onclick = ev => {
  if (ev.target.closest("a")) return sacola.close();
  const b = ev.target.closest("[data-q]"); if (!b) return;
  const i = itens[b.dataset.x]; i.qtd += +b.dataset.q; if (i.qtd < 1) itens.splice(b.dataset.x, 1); pintaSacola();
};
$("#abre-sacola").onclick = () => sacola.showModal();
$(".fecha", sacola).onclick = () => sacola.close();
[janela, sacola].forEach(d => d.addEventListener("click", ev => { if (ev.target === d) d.close(); }));
$$("[data-zap]").forEach(a => a.href = zap(a.dataset.zap));
pintaSacola();
}
