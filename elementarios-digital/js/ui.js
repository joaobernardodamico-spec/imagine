// Elementarios Arena — interface (Taverna de Cristal).

const $ = s => document.querySelector(s);
const app = $('#app');
const UI = { tab: 'build', fTier: 'meu', fRealm: null, fTribe: null, onlyWish: false, targeting: null,
  timer: 0, timerMax: 30, timerOn: true, interval: null, speed: 1, drag: null, phase: 'menu', grim: false };

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const realmVar = r => `var(--${r})`;
const pctClass = v => (v >= 0.3 ? 'hi' : v >= 0.1 ? 'mid' : 'lo');
const pctText = v => (v >= 0.995 ? '99%' : v < 0.005 ? '0%' : Math.round(v * 100) + '%');

// ───────────────────────────── ícones (desenhados, sem emoji)
const ICON = {
  fogo: c => `<svg viewBox="0 0 24 24" fill="${c}"><path d="M12 1.5c.8 3.6 4.9 5.5 4.9 10.6a4.9 4.9 0 0 1-9.8 0c0-2.6 1.4-3.9 2-6 .9 1.1 1.6 2.3 1.9 3.9.9-2.8 1.3-5.2 1-8.5zM12 22.5c-3.9 0-7-2.8-7-6.6 0-1.5.4-2.7 1-3.8-.1 3.2 2.1 6.4 6 6.4s6.1-3.2 6-6.4c.6 1.1 1 2.3 1 3.8 0 3.8-3.1 6.6-7 6.6z"/></svg>`,
  agua: c => `<svg viewBox="0 0 24 24" fill="${c}"><path d="M12 1.8C8.2 7.6 5.2 11 5.2 15.2a6.8 6.8 0 0 0 13.6 0C18.8 11 15.8 7.6 12 1.8zm-3.4 13.5c0 1.9 1.3 3.3 3 3.6.4.1.6.4.5.8-.1.3-.4.5-.8.4-2.4-.4-4.1-2.4-4.1-4.8 0-.4.3-.6.7-.6.4 0 .7.2.7.6z"/></svg>`,
  ar: c => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"><path d="M3 8.5h10.5a3 3 0 1 0-3-3M3 12.5h15.5a3 3 0 1 1-3 3M3 16.5h7"/></svg>`,
  terra: c => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M12 2.5l8.5 9.5-8.5 9.5L3.5 12z"/><path d="M12 7l4.2 5L12 17l-4.2-5z" fill="${c}"/></svg>`,
  eter: c => `<svg viewBox="0 0 24 24" fill="${c}"><path d="M12 0l1.6 8.4L20.5 3.5l-4.9 6.9L24 12l-8.4 1.6 4.9 6.9-6.9-4.9L12 24l-1.6-8.4-6.9 4.9 4.9-6.9L0 12l8.4-1.6L3.5 3.5l6.9 4.9z"/><circle cx="12" cy="12" r="3.2" fill="#04100e"/><circle cx="12" cy="12" r="1.5"/></svg>`,
  coin: () => `<svg viewBox="0 0 24 24"><defs><radialGradient id="gc" cx="35%" cy="30%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#f1c35a"/><stop offset="1" stop-color="#8a5c0c"/></radialGradient></defs><circle cx="12" cy="12" r="10" fill="url(#gc)" stroke="#6b4a0c"/><path d="M12 6.5l1.5 4h4.2l-3.4 2.5 1.3 4.1L12 14.6 8.4 17.1l1.3-4.1L6.3 10.5h4.2z" fill="#a8781c" opacity=".8"/></svg>`,
  heart: () => `<svg viewBox="0 0 24 24"><defs><linearGradient id="hc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb3bd"/><stop offset=".5" stop-color="#ff5468"/><stop offset="1" stop-color="#7a0c1e"/></linearGradient></defs><path d="M12 21.5L3.2 12.4A5.3 5.3 0 0 1 12 5.6a5.3 5.3 0 0 1 8.8 6.8z" fill="url(#hc)" stroke="#3a0610"/><path d="M7 9.5l2.5-1.5" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/></svg>`,
  vault: () => `<svg viewBox="0 0 24 24" fill="none" stroke="#f1c35a" stroke-width="1.8"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M8 6V4h8v2"/><circle cx="12" cy="15" r="2" fill="#f1c35a"/></svg>`,
  book: () => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5zM4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/><path d="M12 6l1 2.5 2.5 1-2.5 1L12 13l-1-2.5-2.5-1 2.5-1z" fill="currentColor"/></svg>`,
  grim: () => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18M7 8h4M7 12h4M7 16h4"/></svg>`,
  sound: on => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${on ? '<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`,
  pause: on => (on ? `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>` : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>`),
  snow: () => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2M4.6 10.6l3.1-.8-.8-3.1M19.4 13.4l-3.1.8.8 3.1M4.6 13.4l3.1.8-.8 3.1M19.4 10.6l-3.1-.8.8-3.1"/></svg>`,
  pin: () => `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 2l7 7-2 1-4 4 .5 5-1.5 1.5-4.5-4.5L4 22l-1-1 5.5-6.5L4 10l1.5-1.5 5 .5 4-4z"/></svg>`,
  reroll: () => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 11a8 8 0 0 0-14.5-4.5L3 9M4 13a8 8 0 0 0 14.5 4.5L21 15"/><path d="M3 4v5h5M21 20v-5h-5"/></svg>`,
  swords: () => `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 2l5 1 9.5 9.5-2 2L5 5zM22 2l-5 1-4.2 4.2 2 2L19 5zM11.2 11.8l-2-2-1.7 1.7 2 2zM5 14l1.5-1.5 5 5L10 19l-1.6-1.6-3.6 3.6-1.8-1.8 3.6-3.6zM19 14l-1.5-1.5-5 5L14 19l1.6-1.6 3.6 3.6 1.8-1.8-3.6-3.6z"/></svg>`,
  shield: () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l7.5 2.6V11c0 4.8-3 8.2-7.5 10-4.5-1.8-7.5-5.2-7.5-10V5.6z"/></svg>',
  trophy: () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5.5H4c0 3 1 4.8 3.4 5M17 5.5h3c0 3-1 4.8-3.4 5M12 14v3.5M8.5 20h7M9.5 20c0-1.6 1-2.5 2.5-2.5s2.5.9 2.5 2.5"/></svg>',
  combo: () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="9" height="13" rx="1.5" transform="rotate(-10 7.5 12.5)"/><rect x="11.5" y="5" width="9" height="13" rx="1.5" transform="rotate(10 16 11.5)"/></svg>',
  up: () => `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l7 9h-4v5H9v-5H5z"/><path d="M8 18h8l-1 4H9z" opacity=".6"/></svg>`,
  sell: () => `<svg viewBox="0 0 24 24" fill="none" stroke="#f1c35a" stroke-width="1.8"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v5c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 11v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/></svg>`,
  burn: () => `<svg viewBox="0 0 24 24" fill="#ff8a4a"><path d="M12 1.5c.8 3.6 4.9 5.5 4.9 10.6a4.9 4.9 0 0 1-9.8 0c0-2.6 1.4-3.9 2-6 .9 1.1 1.6 2.3 1.9 3.9.9-2.8 1.3-5.2 1-8.5z"/><path d="M5 20h14" stroke="#ff8a4a" stroke-width="2"/></svg>`,
  sigil: () => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="32" cy="32" r="28"/><circle cx="32" cy="32" r="20" stroke-dasharray="3 4"/><path d="M32 6l7 26-7 26-7-26z"/><path d="M6 32l26-7 26 7-26 7z"/><circle cx="32" cy="32" r="4" fill="currentColor"/></svg>`,
  kw: {
    taunt: '<svg viewBox="0 0 24 24" fill="#cfe9e4"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff0aa" stroke-width="2.4"><circle cx="12" cy="12" r="8"/></svg>',
    windfury: '<svg viewBox="0 0 24 24" fill="none" stroke="#9fe8ff" stroke-width="2.4" stroke-linecap="round"><path d="M3 9h11a3 3 0 1 0-3-3M3 15h14a3 3 0 1 1-3 3"/></svg>',
    reborn: '<svg viewBox="0 0 24 24" fill="none" stroke="#b9ffcf" stroke-width="2.4" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/></svg>',
    poison: '<svg viewBox="0 0 24 24" fill="#9dff7a"><path d="M12 2C8 8 6 11 6 14.5a6 6 0 0 0 12 0C18 11 16 8 12 2z"/></svg>',
    magnetic: '<svg viewBox="0 0 24 24" fill="none" stroke="#ff9ab0" stroke-width="2.6"><path d="M6 3v9a6 6 0 0 0 12 0V3"/></svg>',
  },
};
const RELIC = {
  adaga: () => `<svg viewBox="0 0 64 64"><defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#cfd8dc"/><stop offset="1" stop-color="#ff6a3d"/></linearGradient></defs>
    <path d="M44 6l6 6-24 24-6-6z" fill="url(#rb)" stroke="#3a1a0a"/><path d="M44 6l6 6-14 14" stroke="#fff" stroke-width="1" opacity=".7" fill="none"/>
    <path d="M16 30l18 18-4 4-18-18z" fill="#7a3b12" stroke="#2a1205"/><path d="M14 44l6 6-8 8-6-6z" fill="#3a1a0a" stroke="#ff6a3d"/><circle cx="25" cy="39" r="3" fill="#ff6a3d"/></svg>`,
  anel: () => `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="40" rx="18" ry="16" fill="none" stroke="#e8c26a" stroke-width="6"/><ellipse cx="32" cy="40" rx="18" ry="16" fill="none" stroke="#8a6a1c" stroke-width="1"/>
    <path d="M22 22l10-14 10 14-10 8z" fill="#4aa8ff" stroke="#bfe3ff"/><path d="M27 21l5-8 5 8" fill="none" stroke="#fff" opacity=".7"/></svg>`,
  relogio: () => `<svg viewBox="0 0 64 64"><rect x="27" y="2" width="10" height="8" rx="2" fill="#e8c26a"/><circle cx="32" cy="36" r="24" fill="#1b1404" stroke="#e8c26a" stroke-width="4"/>
    <circle cx="32" cy="36" r="19" fill="#0c0a02" stroke="#ffd257" stroke-dasharray="2 6"/>
    <g class="hand-m"><line x1="32" y1="36" x2="32" y2="20" stroke="#ffd257" stroke-width="3" stroke-linecap="round"/></g>
    <g class="hand-h"><line x1="32" y1="36" x2="42" y2="36" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g><circle cx="32" cy="36" r="3" fill="#ffd257"/></svg>`,
  amuleto: c => `<svg viewBox="0 0 64 64"><path d="M12 6 Q32 26 52 6" fill="none" stroke="#8a6a1c" stroke-width="2"/><path d="M32 18l18 18-18 22-18-22z" fill="#123b1c" stroke="#56e07a" stroke-width="3"/>
    ${[0, 1, 2].map(i => `<circle cx="${24 + i * 8}" cy="38" r="3" fill="${i < c ? '#56e07a' : '#1d4a28'}" ${i < c ? 'style="filter:drop-shadow(0 0 4px #56e07a)"' : ''}/>`).join('')}</svg>`,
};
const rIcon = r => (REALMS[r] ? `<i class="sym sym-${r}" title="${REALMS[r].name}"></i>` : (r === 'eter' ? ICON.eter('var(--eter)') : ''));
const rankLabel = tribe => ({ 1: 'A', 11: 'J', 12: 'Q', 13: 'K' }[TRIBES[tribe].rank] || String(TRIBES[tribe].rank));
// cartinha em miniatura (valor + naipe) usada no poker
const chip = (rank, realm, cls = '') => `<span class="chip ${cls}" style="--realm:var(--${realm})"><b>${rank}</b>${rIcon(realm)}</span>`;
const chipOf = m => chip(rankLabel(m.tribe), m.realm);
const POKER_EXAMPLE = {
  par: [['A', 'fogo'], ['A', 'agua']],
  doispares: [['A', 'fogo'], ['A', 'ar'], ['K', 'agua'], ['K', 'terra']],
  trinca: [['7', 'fogo'], ['7', 'agua'], ['7', 'terra']],
  sequencia: [['5', 'ar'], ['6', 'fogo'], ['7', 'terra'], ['8', 'agua'], ['9', 'fogo']],
  flush: [['2', 'fogo'], ['5', 'fogo'], ['8', 'fogo'], ['J', 'fogo'], ['K', 'fogo']],
  full: [['Q', 'agua'], ['Q', 'ar'], ['Q', 'terra'], ['4', 'fogo'], ['4', 'agua']],
  quadra: [['9', 'fogo'], ['9', 'agua'], ['9', 'ar'], ['9', 'terra']],
  sflush: [['4', 'agua'], ['5', 'agua'], ['6', 'agua'], ['7', 'agua'], ['8', 'agua']],
  royal: [['10', 'terra'], ['J', 'terra'], ['Q', 'terra'], ['K', 'terra'], ['A', 'terra']],
};
const pokerExample = id => `<span class="chips">${(POKER_EXAMPLE[id] || []).map(([r, rl]) => chip(r, rl)).join('')}</span>`;

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 1700);
}

// ───────────────────────────── cartas
const cardActs = (m, sv) => `<button class="b-sell" data-act="sell" data-uid="${m.uid}" title="Vender: +${sv} ouro">${ICON.sell()}<span>Vender +${sv}</span></button><button class="b-burn" data-act="burn" data-uid="${m.uid}" title="Queimar: +${m.golden ? 3 : 1} Éter de ${REALMS[m.realm].name}">${ICON.burn()}<span>Queimar +${m.golden ? 3 : 1} Éter</span></button>`;
// leque da mão: ângulo e altura de cada carta
const fan = (i, n) => { const k = i - (n - 1) / 2; return `--n:${n};--k:${k};--k2:${(k * k * Math.min(1, 14 / ((n - 1) ** 2 || 1))).toFixed(2)};--gap:${n > 1 ? Math.min(8, Math.floor((760 - 128 * n) / (n - 1))) : 0};`; };
// ataque (vermelho) e vida (verde): só o número; o data-v desenha o contorno por trás
const numero = (tipo, v, cls) => `<div class="${tipo} ${cls}" data-v="${v}">${v}</div>`;
function minionCard(m, zone, extra = {}) {
  const c = CARD_BY_ID[m.id];
  const kws = (m.kw instanceof Set ? [...m.kw] : m.kw || []);
  const classes = ['card', zone, extra.sm ? 'sm' : '', m.golden ? 'golden' : '', extra.trioReady ? 'trio-ready' : '', kws.includes('shield') ? 'shield' : '', kws.includes('taunt') ? 'taunt' : '',
    m.tribe === G.manilha && zone !== 'disc' ? 'manilha' : '', extra.cls || ''].join(' ');
  const mult = m.golden ? 2 : 1;
  const digitos = `${m.atk}${Math.max(0, m.hp)}`.length; // 4 ou mais dígitos na carta: letra menor, para os dois números não se encostarem
  const aperto = digitos > 4 ? 'longo' : digitos > 3 ? 'duplo' : '';
  const baseA = c ? c.atk * mult : m.atk, baseH = c ? c.hp * mult : m.hp;
  const tier = '<div class="tier">' + '<i></i>'.repeat(m.tier || 1) + '</div>';
  const kwIcons = kws.map(k => (ICON.kw[k] ? `<i title="${KEYWORDS[k].name}">${ICON.kw[k]}</i>` : '')).join('');
  const sv = SELL_VALUE_BY_TIER[m.tier] + (m.golden ? 1 : 0);
  let acts = '';
  if (zone === 'hand') acts = `<div class="acts"><button class="b-play" data-act="play" data-uid="${m.uid}">Jogar</button>${cardActs(m, sv)}</div>`;
  if (zone === 'board' && !UI.targeting) acts = `<div class="acts">${cardActs(m, sv)}</div>`;
  const dmg = extra.dmg ? `<div class="dmg">-${extra.dmg}</div>` : '';
  const draggable = '';
  const act = extra.act ? `data-act="${extra.act}"` : '';
  const key = extra.key || (zone === 'shop' ? 's' : zone === 'combat' ? 'c' : 'm') + m.uid;
  return `<div class="${classes}" style="${extra.style || ''}--realm:${realmVar(m.realm)};background-image:url('${c ? c.art : ''}')" data-card="${m.id || ''}" data-golden="${m.golden ? 1 : 0}"
    data-uid="${m.uid || ''}" data-key="${key}" data-zone="${zone}" data-realm="${m.realm}" data-tribe="${m.tribe || ''}" ${draggable} ${act}>
    <div class="shine"></div>${tier}<div class="rl">${rIcon(m.realm)}</div>
    ${c && c.dividend ? '<div class="div" title="Dividendos">+$</div>' : ''}
    <div class="kw">${kwIcons}</div>
    ${m.tribe === G.manilha && zone !== 'disc' ? '<div class="flame"></div>' : ''}
    ${m.golden ? '<div class="evo-ring"></div><div class="evo-tag">EVO</div>' : ''}
    ${extra.trio ? `<div class="trio ${extra.trioReady ? 'ready' : ''}" title="${extra.trioReady ? 'Comprando esta, você faz a EVO (3 cópias)' : 'Cópias que você tem para a EVO'}">${extra.trio}</div>` : ''}
    ${m.tribe ? `<div class="rk">${rankLabel(m.tribe)}</div>` : ''}<div class="nm">${esc(m.name)}</div>
    ${numero('atk', m.atk, `${aperto} ${m.atk > baseA ? 'buffed' : ''}`)}${numero('hp', Math.max(0, m.hp), `${aperto} ${m.hp < baseH ? 'hurt' : m.hp > baseH ? 'buffed' : ''}`)}${acts}${dmg}${extra.after || ''}</div>`;
}

function shopCard(p, s, owned = {}) {
  const c = CARD_BY_ID[s.id];
  const cost = minionCost(p, s.id);
  const m = { ...c, uid: s.uid, golden: false };
  const have = owned[s.id] || 0;
  const cls = [p.wishlist.has(s.id) ? 'wish' : '', s.frozen ? 'frozen' : '', s.frozen === 'card' ? 'frozen-card' : ''].join(' ');
  const why = cost > CONFIG.minionCost ? 'Manilha: custa mais' : cost < CONFIG.minionCost ? 'Anel da Maré: 1ª compra da rodada mais barata' : 'Preço em ouro';
  return minionCard(m, 'shop', { cls, act: 'buy', trio: have ? (have >= 2 ? 'EVO' : `${have}/3`) : '', trioReady: have >= 2, after:
    `<i class="ped"></i><div class="cost ${cost > CONFIG.minionCost ? 'up' : cost < CONFIG.minionCost ? 'down' : ''}" title="${why}">${ICON.coin()}${cost}</div>
     ${s.frozen ? '<div class="ice"></div>' : ''}
     <button class="frz ${s.frozen === 'card' ? 'on' : ''}" data-act="freezecard" data-uid="${s.uid}" title="${s.frozen === 'card' ? 'Descongelar (devolve o Éter)' : `Congelar só esta carta · ${CONFIG.freezeCardEther} Éter de ${REALMS[c.realm].name}`}">${ICON.snow()}</button>` });
}

function spellCard(p, item, zone, style = '') {
  if (item.mago) {
    return `<div class="card mago shop" style="--realm:var(--eter)" data-act="mago" data-mago="1" data-key="p${item.uid}" data-zone="spellshop" data-realm="eter">
      <div class="shine"></div><i class="ped"></i><div class="cost">${ICON.coin()}${MAGO_COST}</div><div class="nm">Mago</div></div>`;
  }
  const sp = SPELL_BY_ID[item.spell];
  const cost = zone === 'shop' ? `<div class="cost eth">${etherIcons(spellCost(p, sp.id))}</div>` : '';
  const act = zone === 'shop' ? 'spellbuy' : 'cast';
  return `<div class="card spell ${zone}" data-act="${act}" data-uid="${item.uid}" data-spell="${sp.id}" data-key="${zone === 'shop' ? 'p' : 'm'}${item.uid}" data-zone="${zone}" data-realm="eter" style="${style}">
    <div class="shine"></div>${zone === 'shop' ? '<i class="ped"></i>' : ''}${cost}<div class="sig">${ICON.sigil()}</div><div class="nm">${esc(sp.name)}</div></div>`;
}
const etherIcons = cost => Object.entries(cost).map(([r, n]) => `<span class="ei">${n}${rIcon(r)}</span>`).join('') || 'grátis';

// ───────────────────────────── celular
const emPe = () => innerWidth <= 760 || innerHeight >= innerWidth; // o mesmo corte das folhas de estilo
const toque = () => emPe() || matchMedia('(hover: none)').matches;
// maior carta que cabe em duas zonas (loja e arena, ou os dois lados do duelo), cada uma em 1 ou 2 fileiras
function encaixa(W, H, a, b) {
  const hg = 8, vg = 12;
  let best = { w: 0 };
  for (const ra of [1, 2]) for (const rb of [1, 2]) {
    const ca = Math.ceil(a / ra), cb = Math.ceil(b / rb), c = Math.max(ca, cb);
    const w = Math.min(Math.max(108, W * 0.16), (W - (c - 1) * hg) / c, (H / (ra + rb) - vg) / 1.42);
    if (w > best.w + 0.5) best = { w, ra, rb, ca, cb };
  }
  return best;
}
const seguroTopo = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--st')) || 0;
// a borda da frente da mesa fica a 83% da altura na pintura em pé: a loja e a arena cabem acima dela
function medeMesa(loja, arena) {
  if (loja) UI.medida = [loja, arena];
  document.documentElement.style.setProperty('--alt', innerHeight + 'px');
  if (!emPe() || !UI.medida) return;
  const f = encaixa(innerWidth - 20, innerHeight * 0.83 - 34 - (seguroTopo() + 96) - 38, ...UI.medida);
  const st = document.documentElement.style;
  st.setProperty('--cwm', f.w.toFixed(1) + 'px');
  Object.entries({ cl: f.ca, rl: f.ra, ca: f.cb, ra: f.rb }).forEach(([k, v]) => st.setProperty('--' + k, v));
}
addEventListener('resize', () => medeMesa());
medeMesa();

// ───────────────────────────── tela principal
function render() {
  if (UI.phase !== 'recruit') return;
  Scene.prepara(G.vira.realm);
  const p = G.human;
  const hero = HEROES.find(h => h.id === p.hero);
  const canHero = !p.heroUsed && hero.kind === 'ativo' && p.gold >= hero.cost;
  const viraCard = CARDS.find(c => c.tribe === G.vira.tribe && c.realm === G.vira.realm);
  const ph = evaluatePoker(p.board);
  const low = UI.timerOn && UI.timer <= 10;
  const pos = [...G.players].sort((a, b) => (b.alive - a.alive) || (b.hp - a.hp)).indexOf(p) + 1;
  const shopSlots = SHOP_SLOTS_BY_TIER[p.tier];
  if (UI.targeting && !p.hand.some(x => x.uid === UI.targeting)) UI.targeting = null;
  const income = Math.min(CONFIG.maxGold, CONFIG.startGold + G.round - 1);
  const frac = UI.timerMax && UI.timerOn ? UI.timer / UI.timerMax : 1;
  const owned = {};
  [...p.board, ...p.hand].forEach(m => { if (!isSpell(m) && !m.golden) owned[m.id] = (owned[m.id] || 0) + 1; });
  const trioOf = m => (!m.golden && owned[m.id] === 2 ? { trio: '2/3' } : {});
  const shopFrozen = p.shop.some(s => s.frozen === 'all');
  hideInspector(); fechaFicha();
  medeMesa(Math.max(shopSlots, p.shop.length) + 2, Math.max(4, p.board.length));
  const rolagem = $('.tpanel') && $('.tpanel').dataset.tab === UI.tab ? $('.tpanel').scrollTop : 0;

  app.innerHTML = `
  <div class="game ${UI.grim ? 'livro-aberto' : ''}">
    <header class="hud">
      <img class="logo" src="assets/ui/logo.svg" alt="Elementarios"><img class="logo-e" src="assets/ui/monograma.webp" alt="Elementarios">
      <div class="res">
        <div class="round-plate"><small>Rodada</small><b>${G.round}</b><span class="tv">· Taverna ${p.tier}</span></div>
        <div class="gem hp" id="hud-hp" title="Vida do Feiticeiro">${ICON.heart()}${p.hp}</div>
        <div class="gem gold" id="hud-gold" title="Ouro desta rodada">${ICON.coin()}${p.gold}<small>/ ${income}</small></div>
        <div class="gem gold" id="hud-treasury" title="Tesouro: o ouro que sobra rende +1 a cada 3 (máx +3), dobrado com Goblin no tabuleiro">${ICON.vault()}${p.treasury}${p.lastInterest ? `<small>+${p.lastInterest} juros</small>` : ''}</div>
        ${REALM_ORDER.map(r => `<div class="gem eth" id="hud-ether-${r}" title="Éter de ${REALMS[r].name}" style="color:${realmVar(r)}">${rIcon(r)}<span style="color:var(--ink)">${p.ether[r]}</span></div>`).join('')}
      </div>
      <div class="hud-right">
        <span class="sys"><button class="btn icon" data-act="sound" title="${SFX.muted ? 'Ligar o som' : 'Desligar o som'}">${ICON.sound(!SFX.muted)}</button>
        <button class="btn icon" data-act="timer" title="${UI.timerOn ? 'Pausar o tempo' : 'Voltar a contar o tempo'}">${ICON.pause(UI.timerOn)}</button></span>
        <button class="lutar ${low ? 'low' : ''}" data-act="end" title="Lutar (E)" style="--tf:${frac}"><i class="fuse"></i><em class="tnum">${UI.timerOn ? UI.timer : '∞'}</em><b>Lutar</b>${ICON.swords()}</button>
      </div>
    </header>
    <div class="main ${UI.grim ? '' : 'nogrim'}">
      <aside class="table ${UI.mesaOpen ? 'open' : ''}"><button class="mesa-tab" data-act="mesa" title="Ver os adversários"><span class="t"><small>Mesa</small><b>${pos}º<i> lugar</i></b></span><span class="ic">${ICON.trophy()}</span></button><div class="tbl" data-act="mesa" title="Recolher">${opponentsHTML()}</div>
        <div class="relic-dock ${hero.kind === 'ativo' ? (canHero ? 'ready' : 'spent') : ''}" style="--rc:${realmVar(hero.realm)}" ${hero.kind === 'ativo' ? 'data-act="hero"' : ''} title="${esc(hero.relicName)}: ${esc(hero.text)}">
          <div class="relic r-${hero.relic}" id="relic">${RELIC[hero.relic](p.terraPlayed % 3)}</div>
          <div class="relic-t"><b>${esc(hero.relicName)}</b>${hero.kind === 'ativo' ? (p.heroUsed ? 'usada nesta rodada' : 'clique para usar · ' + hero.cost + ' ouro') : hero.kind === 'carregável' ? (p.terraPlayed % 3) + '/3 cargas' : 'efeito passivo'}</div>
        </div>
      </aside>
      <section class="stage">
        <div class="topline">
          <div class="vira pane">
            <div class="mini" style="background-image:url('${viraCard.art}');color:${realmVar(G.vira.realm)};border-color:${realmVar(G.vira.realm)}"></div>
            <div class="t">Vira <b>${TRIBES[G.vira.tribe].name} de ${REALMS[G.vira.realm].name}</b><br>
              Manilha <em>${TRIBES[G.manilha].name}</em> · +${CONFIG.manilhaBuff}/+${CONFIG.manilhaBuff} e vaga garantida · feitiços de ${REALMS[G.vira.realm].name} −1 Éter</div>
          </div>
          <div class="heroplate pane">
            <div class="medal" style="--rc:${realmVar(hero.realm)}">${rIcon(hero.realm)}</div>
            <div class="t"><b>${esc(hero.name)}</b>${esc(hero.relicName)}</div>
            ${hero.kind === 'ativo' ? `<button class="btn sm" data-act="hero" ${canHero ? '' : 'disabled'}>Poder · ${hero.cost}</button>` : ''}
          </div>
        </div>

        <div class="counter-head">
          <div class="label" style="flex:1">Taverna · Nível ${p.tier}</div>
          <div class="tiers" title="Nível da Taverna">${[1, 2, 3, 4, 5, 6, 7].map(t => `<i class="${t <= p.tier ? 'on' : ''}"></i>`).join('')}</div>
          <button class="disco d-up ${p.tier >= 7 ? '' : p.gold >= p.upgradeCost ? 'pode' : 'falta'}" id="btn-up" data-act="upgrade" ${p.tier >= 7 ? 'disabled' : ''}><span class="disc">${ICON.up()}</span><span class="tx" data-s="${p.tier >= 7 ? 'Máximo' : `Nível ${p.tier + 1}`}">${p.tier >= 7 ? 'Taverna no máximo' : `Subir a Taverna para o nível ${p.tier + 1}`}<kbd>U</kbd></span>${p.tier >= 7 ? '' : `<em class="price">${ICON.coin()}${p.upgradeCost}</em>`}</button>
          <button class="disco d-roll ${p.freeRerolls || p.gold >= CONFIG.rerollCost ? '' : 'falta'}" data-act="reroll" style="--rc:${realmVar(G.vira.realm)}"><span class="disc">${ICON.reroll()}</span><span class="tx" data-s="Renovar">Renovar as cartas da mesa<kbd>R</kbd></span><em class="price">${p.freeRerolls ? 'grátis' : ICON.coin() + CONFIG.rerollCost}</em></button>
          <button class="disco d-ice ${shopFrozen ? 'on' : ''}" data-act="freeze"><span class="disc">${ICON.snow()}</span><span class="tx" data-s="${shopFrozen ? 'Descongelar' : 'Congelar'}">${shopFrozen ? 'Descongelar a Taverna' : 'Congelar a Taverna para a próxima rodada (grátis)'}<kbd>F</kbd></span></button>
        </div>
        <div class="counter ${shopFrozen ? 'frozen' : ''}">
          <div class="shoprow">${p.shop.map(s => shopCard(p, s, owned)).join('')}${'<div class="slot-empty"></div>'.repeat(Math.max(0, shopSlots - p.shop.length))}</div>
          <div class="spells">${p.spellShop.map(s => spellCard(p, s, 'shop')).join('')}</div>
        </div>

        ${UI.targeting ? `<div class="target-hint"><span>Escolha um lacaio para <b>${esc(SPELL_BY_ID[p.hand.find(x => x.uid === UI.targeting).spell].name)}</b></span><button class="btn sm" data-act="cancel">Cancelar${toque() ? '' : ' · Esc'}</button></div>` : ''}

        <div class="label c">Arena · ${p.board.length}/${CONFIG.boardSize} · <span class="pokerbadge ${ph.hand.rank ? 'on' : ''}" data-act="marca" data-tab="comb" title="Combinação da arena"> ${ph.hand.name}</span></div>
        <div class="pavio ${low ? 'low' : ''}" style="--pv:${UI.timer / 10}"><i></i></div>
        <div class="arena" data-drop="board">${p.board.length ? (() => { const inHand = new Set(ph.cards.map(x => x.uid)); return p.board.map(m => minionCard(m, 'board', UI.targeting ? { cls: 'targetable', act: 'target' } : { cls: inHand.has(m.uid) ? 'inpoker' : '', ...trioOf(m) })); })().join('') : (p.hand.some(m => !isSpell(m)) ? '<span class="hint">Arraste uma carta da mão para a mesa</span>' : '')}</div>

        <div class="handwrap">
          <div class="portal sell" data-drop="sell">${ICON.sell()}Vender<br>ouro</div>
          <div class="hand" data-drop="hand">${p.hand.map((m, i) => (isSpell(m) ? spellCard(p, m, 'hand', fan(i, p.hand.length)) : minionCard(m, 'hand', { act: 'play', style: fan(i, p.hand.length), ...trioOf(m) }))).join('')}</div>
          <div class="portal burn" data-drop="burn">${ICON.burn()}Queimar<br>Éter</div>
        </div>
      </section>
      <nav class="marcas" aria-label="Grimório">
        <button class="vira-carta" data-act="marca" data-tab="build" data-card="${viraCard.id}" data-realm="${G.vira.realm}" style="--realm:${realmVar(G.vira.realm)}" aria-label="Vira da rodada: ${TRIBES[G.vira.tribe].name} de ${REALMS[G.vira.realm].name}">
          <span class="vc-art" style="background-image:url('${viraCard.art}')"></span><span class="vc-rk">${rankLabel(G.vira.tribe)}</span><span class="vc-tag">Vira</span>
          <span class="vc-nm"><b>${TRIBES[G.vira.tribe].name} de ${REALMS[G.vira.realm].name}</b><small>Manilha: <em>${rankLabel(G.manilha)} ${TRIBES[G.manilha].name}</em></small></span>
        </button>
        ${[['build', ICON.shield(), 'Sua build', 'Resumo', 'so-livro'], ['comb', ICON.combo(), ph.hand.name, 'Combinação', ph.hand.rank ? 'acesa' : ''], ['lacaios', ICON.grim(), 'Lacaios', 'Chances e estoque', ''], ['acoes', ICON.book(), 'Partida', 'Ações e histórico', '']]
          .map(([k, ic, b, sm, cls]) => `<button class="marca ${cls} ${UI.grim && UI.tab === k ? 'on' : ''}" data-act="marca" data-tab="${k}" title="${k === 'comb' ? 'Combinações' : b}"><span class="ic">${ic}</span><span class="t"><small>${sm}</small><b>${b}</b></span></button>`).join('')}
      </nav>
      ${UI.grim ? `<aside class="grim ${UI.grimAnim ? 'anim' : ''}"><button class="grim-x" data-act="grim" title="Fechar (G)">✕</button>${trackerHTML()}</aside>` : `<button class="grim-tab" data-act="grim" title="Abrir o Grimório (G)">${ICON.grim()}<span>Grimório</span></button>`}
    </div>
  </div>`;
  if (rolagem) $('.tpanel').scrollTop = rolagem;
}

function opponentsHTML() {
  const list = [...G.players].sort((a, b) => (b.alive - a.alive) || (b.hp - a.hp));
  return `<div class="label">Mesa</div>` + list.map(o => {
    const hero = HEROES.find(h => h.id === o.hero);
    return `<div class="opp ${o.isHuman ? 'you' : ''} ${o.alive ? '' : 'dead'}">
      <div class="medal" style="--rc:${realmVar(hero.realm)}">${rIcon(hero.realm)}<span class="lv"><span>${o.tier}</span></span></div>
      <div><div class="nm">${esc(o.name)}</div><div class="meta">${o.alive ? (o.lastResult || 'aguardando') + (!o.isHuman ? ' · ' + o.board.length + ' cartas' : '') : o.placement + 'º lugar'}</div></div>
      <span class="hpv">${o.alive ? o.hp : '✝'}</span><span class="hpmini">${o.alive ? o.hp : '✝'}</span>
      <div class="bar"><i style="width:${Math.max(0, o.hp) / CONFIG.heroHp * 100}%"></i></div>
    </div>`;
  }).join('');
}

// ───────────────────────────── HUD da composição (o que a sua arena está bufando)
function compHudHTML() {
  const p = G.human, b = p.board;
  const ph = evaluatePoker(b);
  const pill = (icon, val, label, cls = '') => `<div class="pill ${cls}"><span class="pi">${icon}</span><b>${val}</b><small>${label}</small></div>`;
  const atk = b.reduce((a, m) => a + m.atk, 0), hp = b.reduce((a, m) => a + m.hp, 0);
  const vc = CARDS.find(c => c.tribe === G.vira.tribe && c.realm === G.vira.realm);
  let html = `<div class="ch-vira" style="--rc:${realmVar(G.vira.realm)}"><div class="mini" style="background-image:url('${vc.art}')"></div>
      <div><small>Vira</small><b>${TRIBES[G.vira.tribe].name} de ${REALMS[G.vira.realm].name}</b>
      <span>Manilha <em>${TRIBES[G.manilha].name}</em> · +${CONFIG.manilhaBuff}/+${CONFIG.manilhaBuff} · feitiços de ${REALMS[G.vira.realm].name} −1 Éter</span></div></div>
    <div class="ch-title">Sua build <small>arena ${b.length}/${CONFIG.boardSize}</small></div>
    <div class="ch-hand ${ph.hand.rank ? '' : 'none'}"><small>Combinação</small><b>${ph.hand.name}</b>${ph.cards.length ? `<span class="chips">${ph.cards.map(chipOf).join('')}</span>` : ''}
      <span class="ch-bonus">${ph.hand.rank ? ph.hand.text : 'Monte pares, sequências ou flush na arena.'}</span></div>
    <div class="pills">${pill(`<i class="cor-a">${SWORD}</i>`, atk, 'ataque')}${pill(`<i class="cor-v">${HEART}</i>`, hp, 'vida')}</div>`;

  const buffs = [];
  const man = b.filter(m => m.tribe === G.manilha).length;
  const best = man ? Math.min(...b.filter(m => m.tribe === G.manilha).map(m => suitRank(m.realm))) : -1;
  buffs.push(pill(`<b class="rkp">${rankLabel(G.manilha)}</b>`, `+${CONFIG.manilhaBuff}/+${CONFIG.manilhaBuff}`, `Manilha · ${TRIBES[G.manilha].name} ×${man}${man ? ` · ${SUITS[best].sym} ${SUITS[best].name}` : ''}`, man ? 'on' : 'off'));
  REALM_ORDER.forEach(r => { const n = realmCount(p, r); if (n) buffs.push(pill(rIcon(r), `${n}/5`, `${REALMS[r].name} · flush`, n >= 3 ? 'on' : '')); });
  const royal = { deathrattle: ['Último Suspiro', 'paladino'], endTurn: ['Fim de Turno', 'rainha'], battlecry: ['Grito de Guerra', 'rei'] };
  Object.entries(royal).forEach(([k, [name]]) => {
    const n = b.filter(m => CARD_BY_ID[m.id] && CARD_BY_ID[m.id][k]).length;
    const mult = royalMult(p, k);
    if (n || mult > 1) buffs.push(pill(mult > 1 ? `<b class="rkp">×${mult}</b>` : '<b class="rkp">•</b>', n, name, mult > 1 ? 'on gold' : ''));
  });
  const rally = b.filter(m => CARD_BY_ID[m.id] && CARD_BY_ID[m.id].rally).length;
  if (rally) buffs.push(pill('<b class="rkp">⚔</b>', rally, 'Conclamar'));
  const divd = b.filter(m => CARD_BY_ID[m.id] && CARD_BY_ID[m.id].dividend).length;
  if (divd) buffs.push(pill(ICON.coin(), `+${divd}`, 'dividendos/turno', 'gold'));
  let reacts = 0; const used = new Set();
  for (let i = 0; i + 1 < b.length; i++) { if (used.has(i) || used.has(i + 1) || b[i].realm === b[i + 1].realm) continue; if (REACTIONS[[b[i].realm, b[i + 1].realm].sort().join('|')]) { reacts++; used.add(i); used.add(i + 1); } }
  if (reacts) buffs.push(pill(ICON.eter('var(--eter)'), reacts, 'reações elementais', 'on'));
  html += `<div class="ch-sub">Mecânicas ativas</div><div class="pills">${buffs.join('')}</div>`;
  return html;
}

// ───────────────────────────── Grimório: Combinações · Lacaios · Ações
function trackerHTML() {
  const tabs = [['build', 'Sua build'], ['comb', 'Combinações'], ['lacaios', 'Lacaios'], ['acoes', 'Partida']];
  const views = { build: () => `<div class="comphud">${compHudHTML()}</div>`, comb: combHTML, lacaios: lacaiosHTML, acoes: actionsHTML };
  if (!views[UI.tab]) UI.tab = 'build';
  return `<div class="tabs">${tabs.map(([k, n]) => `<button class="${UI.tab === k ? 'on' : ''}" data-act="tab" data-tab="${k}">${n}</button>`).join('')}</div>
    <div class="tpanel" data-tab="${UI.tab}"><b class="grim-tit">${tabs.find(([k]) => k === UI.tab)[1]}</b>${views[UI.tab]()}</div>`;
}

// carta do Ciclo (consulta do baralho físico) + a ordem dos naipes desta rodada
function cicloHTML() {
  const ord = suitOrder();
  return `<div class="ciclo">
    <div class="cy-card" style="background-image:url('assets/ui/ciclo.webp')" title="Ciclo elemental: Fogo → Água → Ar → Terra → Fogo"></div>
    <div class="cy-body"><b>Desempate</b><small>A Manilha de naipe mais forte começa atacando</small>
      ${ord.map((r, i) => `<div class="cy-row ${i === 0 ? 'top' : ''}" style="--realm:var(--${r})"><span class="cy-s">${SUITS[i].sym}</span>${rIcon(r)}<span>${REALMS[r].name}</span><em>${SUITS[i].name}${i === 0 ? ' · Vira' : ''}</em></div>`).join('')}
      <small class="cy-note">No ciclo, quem vem antes causa +1 de dano no seguinte.</small></div></div>`;
}

function combHTML() {
  const p = G.human;
  const mine = [...p.board, ...p.hand].filter(m => !isSpell(m));
  const ph = evaluatePoker(p.board);
  const prog = pokerProgress(mine);
  let html = cicloHTML();
  html += `<div class="c-sec">Na arena</div>
    <div class="bonus on" style="flex-direction:column;align-items:flex-start"><span style="font:700 20px var(--display);color:var(--teal)">${ph.hand.name}</span>
    <span class="note" style="margin:0">${ph.hand.text}</span>${ph.cards.length ? `<span class="chips">${ph.cards.map(chipOf).join('')}</span>` : ''}</div>`;
  const outs = pokerOuts(mine);
  if (outs.length) html += `<div class="note" style="margin:4px 0 0">Contando a mão também:</div>` + outs.map(o => `<div class="bonus"><span>${o}</span></div>`).join('');
  const hands = [...POKER_HANDS].reverse().filter(h => h.rank > 0);
  html += `<div class="c-sec">Combinações <small>valor = número · naipe = reino</small></div><div class="c-hands">` + hands.map(h => {
    const miss = prog[h.id];
    const state = ph.hand.id === h.id ? 'now' : miss === 0 ? 'ready' : miss === 1 ? 'near' : miss === 2 ? 'mid' : 'far';
    const tag = state === 'now' ? 'NA ARENA' : state === 'ready' ? 'NA MÃO' : 'falta' + (miss > 1 ? 'm ' : ' ') + miss;
    return `<div class="c-hand ${state}" title="${esc(h.text)}"><span class="c-hn">${h.name}</span>${pokerExample(h.id)}<span class="c-tag">${tag}</span></div>`;
  }).join('') + '</div>';
  html += `<p class="note">A melhor combinação de 5 cartas da arena vale no início de cada combate. Sequência aceita Ás baixo (Ás-2-3-4-5) e alto (10-J-Q-K-Ás). Flush ativa o poder do reino: ${REALM_ORDER.map(r => `${REALMS[r].name}, ${REALM_POWER[r]}`).join('; ')}.</p>`;
  html += `<div class="c-sec">Reações na arena</div>`;
  const usedR = new Set(); let found = 0;
  for (let i = 0; i + 1 < p.board.length; i++) {
    const l = p.board[i], r = p.board[i + 1];
    if (usedR.has(i) || usedR.has(i + 1) || l.realm === r.realm) continue;
    const re = REACTIONS[[l.realm, r.realm].sort().join('|')];
    if (!re) continue;
    usedR.add(i); usedR.add(i + 1); found++;
    html += `<div class="bonus on"><span><b>${re.name}</b> · ${esc(l.name)} + ${esc(r.name)}</span></div><div class="note" style="margin:-2px 0 6px 8px">${re.text}</div>`;
  }
  if (!found) html += `<p class="note">Cartas de reinos diferentes lado a lado reagem no início do combate.</p>`;
  return html;
}

// lista estilo tracker: rosto do personagem, cópias que você tem, chance e estoque
function lacaiosHTML() {
  const p = G.human;
  const mine = [...p.board, ...p.hand].filter(m => !isSpell(m));
  const best = evaluatePoker(mine);
  const owned = {};
  mine.forEach(m => { if (!m.golden) owned[m.id] = (owned[m.id] || 0) + 1; });
  const improves = {};
  CARDS.forEach(c => {
    if (c.tier > p.tier) return;
    const r = evaluatePoker([...mine, { tribe: c.tribe, realm: c.realm }]).hand;
    if (r.rank > best.hand.rank) improves[c.id] = r.name;
  });
  let html = '';
  const wish = [...p.wishlist].map(id => shopOdds(p, id));
  const wishAny = wish.length ? 1 - wish.reduce((a, v) => a * (1 - v), 1) : 0;
  if (p.wishlist.size) html += `<div class="bonus on"><span>★ Ver um desejo na próxima renovação</span><b class="pct ${pctClass(wishAny)}">${pctText(wishAny)}</b></div>`;
  Object.keys(owned).filter(id => owned[id] === 2).forEach(id => {
    const o = shopOdds(p, id);
    html += `<div class="bonus on evo"><span>EVO de ${esc(CARD_BY_ID[id].name)} · falta 1 · em 5 renovações</span><b class="pct ${pctClass(o)}">${pctText(o)} · ${pctText(1 - Math.pow(1 - o, 5))}</b></div>`;
  });
  const tierSel = UI.compTier || p.tier;
  html += `<div class="c-sec">Lacaios por nível <small>${Object.keys(improves).length} melhoram sua combinação</small></div>
    <div class="c-tiers">${[1, 2, 3, 4, 5, 6, 7].map(t => `<button class="c-tbtn ${t === tierSel ? 'on' : ''} ${t > p.tier ? 'lk' : ''}" data-act="ctier" data-t="${t}" title="Nível ${t}${t > p.tier ? ' (bloqueado)' : ''}">${t}</button>`).join('')}</div>`;
  const locked = tierSel > p.tier;
  const tribes = Object.keys(TRIBES).filter(t => TRIBES[t].tier === tierSel);
  html += `<div class="c-list ${locked ? 'locked' : ''}">` + tribes.map(tr => {
    const cards = CARDS.filter(c => c.tribe === tr).sort((x, y) => REALM_ORDER.indexOf(x.realm) - REALM_ORDER.indexOf(y.realm));
    return `<div class="c-tribe"><b>${rankLabel(tr)}</b>${TRIBES[tr].name}${tr === G.manilha ? '<em>Manilha</em>' : ''}</div>` + cards.map(c => {
      const left = G.pool[c.id], total = COPIES_BY_TIER[c.tier];
      const own = owned[c.id] || 0;
      const o = shopOdds(p, c.id);
      return `<div class="c-card ${improves[c.id] ? 'up' : ''} ${c.tribe === G.manilha ? 'man' : ''} ${left === 0 ? 'out' : ''} ${own === 2 ? 'evo' : ''}" style="--realm:var(--${c.realm})" data-card="${c.id}" data-act="wish" data-id="${c.id}">
        <span class="c-face" style="background-image:url('${c.art}')"></span>
        ${rIcon(c.realm)}<span class="c-nm">${esc(c.name)}${p.wishlist.has(c.id) ? ' <i class="c-star">★</i>' : ''}</span>
        ${improves[c.id] ? `<span class="c-up">↑ ${improves[c.id]}</span>` : ''}
        ${own ? `<span class="c-own ${own === 2 ? 'evo' : ''}" title="Você tem ${own} de 3 para a EVO">${own}/3</span>` : ''}
        <span class="c-pct ${locked ? 'lo' : pctClass(o)}" title="Chance de aparecer na próxima renovação">${locked ? '—' : pctText(o)}</span>
        <span class="c-left" title="${left} de ${total} no estoque da mesa">${left}</span></div>`;
    }).join('');
  }).join('') + '</div>';
  html += `<p class="note">${toque() ? 'Toque numa carta para ver o que ela faz e marcar como desejo ★' : 'Clique numa carta para marcar como desejo ★'} · % = chance de aparecer na próxima renovação · número = cópias no estoque da mesa.</p>`;
  return html;
}

function actionsHTML() {
  const p = G.human, rs = p.roundStats, st = p.stats;
  const row = (k, a, b) => `<div class="kv"><span>${k}</span><b>${a}</b><b style="color:var(--mute)">${b}</b></div>`;
  const KI = { buy: '◆', sell: '$', burn: '✦', spell: '✧', spellbuy: '✧', mago: '✧', triple: '★', upgrade: '▲', combat: '⚔', reroll: '↻', freeze: '❄', play: '▸', discover: '◇', hero: '◎', treasury: '$' };
  const items = [...p.board, ...p.hand].filter(m => !isSpell(m));
  const boardVal = items.reduce((v, m) => v + SELL_VALUE_BY_TIER[m.tier] + (m.golden ? 1 : 0), 0);
  const eth = Object.values(p.ether).reduce((a, b) => a + b, 0);
  return `<button class="livro-btn" data-act="livro">${ICON.book()}<span><b>Livro da Partida</b><small>linha do tempo, combates e raio-x</small></span></button>
    <div class="cel-sys"><button class="btn" data-act="sound">${ICON.sound(!SFX.muted)}${SFX.muted ? 'Som desligado' : 'Som ligado'}</button><button class="btn" data-act="timer">${ICON.pause(UI.timerOn)}${UI.timerOn ? 'Pausar o tempo' : 'Tempo pausado'}</button></div>
    <div class="c-sec">Tesouro</div>
    <div class="kv"><span>Caixa</span><b>${p.gold}</b></div>
    <div class="kv"><span>Tesouro</span><b>${p.treasury}</b></div>
    <div class="kv"><span>Valor de venda das cartas</span><b>${boardVal}</b></div>
    <div class="kv"><span>Éter</span><b>${eth}</b></div>
    <div class="kv"><span><b>Patrimônio</b></span><b style="color:var(--gold)">${networth(p)}</b></div>
    <p class="note">Ouro que sobra vai pro Tesouro e rende +1 a cada 3 (máx +3/rodada). Com Goblin na arena, os juros dobram.</p>
    <div class="c-sec">Ações</div>
    <div class="kv" style="color:var(--mute)"><span></span><span>rodada</span><span>partida</span></div>
    ${row('Ouro no início', rs.goldStart, '—')}
    ${row('Compras', rs.bought, st.bought)}${row('Vendas', rs.sold, st.sold)}${row('Queimas', rs.burned, st.burned)}
    ${row('Feitiços', rs.spells, st.spells)}${row('Renovações', rs.rerolls, st.rerolls)}${row('EVOs', '—', st.triples)}
    ${row('Ouro gasto', '—', st.goldSpent)}
    <div class="c-sec">Últimas ações</div>
    ${G.log.slice(-14).reverse().map(l => `<div class="logrow"><span><span class="k">${KI[l.kind] || '·'}</span>${esc(l.text)}</span></div>`).join('')}
    <div class="c-sec">Curva da mesa</div>${worthChart(290, 180)}`;
}

function worthChart(w, h) {
  const series = G.players.map(p => p.networth);
  const n = Math.max(2, ...series.map(s => s.length));
  const max = Math.max(5, ...series.flat().filter(v => v != null));
  const x = i => 24 + (i / (n - 1)) * (w - 34), y = v => h - 18 - (v / max) * (h - 30);
  const colors = ['#43f0d0', '#ff6a3d', '#4aa8ff', '#ffd257', '#56e07a', '#ff8fb1', '#b69cff', '#c9d6d3'];
  const lines = G.players.map((p, idx) => {
    const pts = p.networth.map((v, i) => (v == null ? null : `${x(i)},${y(v)}`)).filter(Boolean).join(' ');
    return pts ? `<polyline points="${pts}" fill="none" stroke="${colors[idx]}" stroke-width="${p.isHuman ? 3 : 1.3}" opacity="${p.isHuman ? 1 : .55}" ${p.isHuman ? 'style="filter:drop-shadow(0 0 4px #43f0d0)"' : ''}/>` : '';
  }).join('');
  const legend = G.players.map((p, i) => `<span style="color:${colors[i]};font-size:11px;margin-right:9px;display:inline-block">● ${esc(p.name)}</span>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" style="background:rgba(2,10,9,.6);border:1px solid var(--line);border-radius:3px">
    <text x="4" y="12" fill="#84b0a8" font-size="9">${max}</text><text x="4" y="${h - 18}" fill="#84b0a8" font-size="9">0</text>
    <line x1="24" y1="${h - 18}" x2="${w - 10}" y2="${h - 18}" stroke="rgba(67,240,208,.2)"/>${lines}
    <text x="${w - 10}" y="${h - 4}" fill="#84b0a8" font-size="9" text-anchor="end">rodada ${n - 1 || 1}</text></svg><div style="margin-top:6px">${legend}</div>`;
}

// ───────────────────────────── fluxo
function menu() {
  UI.phase = 'menu';
  document.body.classList.remove('camera');
  document.body.classList.add('menu');
  app.innerHTML = `<div class="splash"><div>
    <img class="biglogo" src="assets/ui/logo.svg" alt="Elementarios">
    <div class="tag">ARENA · PROTÓTIPO</div>
    <div class="box pane" style="max-width:1000px;text-align:left"><h2>Escolha seu Feiticeiro</h2>
      <div class="sub">Heróis provisórios. 8 Feiticeiros, Taverna de 1 a 7, o último de pé vence.</div>
      <div class="choices">${HEROES.map(h => `<div class="hero" style="--rc:${realmVar(h.realm)}" data-act="hero-pick" data-id="${h.id}">
        <div class="crest relic r-${h.relic}">${RELIC[h.relic](3)}</div><div class="k">${h.kind} · ${esc(h.relicName)}</div><h3>${esc(h.name)}</h3><p>${esc(h.text)}</p></div>`).join('')}</div>
    </div></div></div>`;
}

function beginGame(heroId) {
  SFX.unlock();
  SFX.ambient(true);
  document.body.classList.remove('menu');
  newGame(heroId);
  nextRound();
}

function nextRound() {
  UI.compTier = null;
  startRound();
  for (const b of alivePlayers()) if (!b.isHuman) botTurn(b);
  UI.phase = 'recruit';
  document.body.classList.remove('camera');
  UI.targeting = null;
  UI.timerMax = Math.min(CONFIG.timerMax, CONFIG.timerBase + CONFIG.timerPerRound * (G.round - 1));
  startTimer(UI.timerMax);
  render();
  SFX.round();
  const r = $('.round-plate');
  if (r) { const rr = r.getBoundingClientRect(); FX.floatText(innerWidth / 2, innerHeight * 0.45, `Rodada ${G.round}`, 'big'); }
  FX.transition(new Map(), { kind: 'reroll' });
}

function startTimer(s) {
  UI.timer = s;
  clearInterval(UI.interval);
  UI.interval = setInterval(() => {
    if (!UI.timerOn || UI.phase !== 'recruit' || !$('#modal').hidden) return;
    UI.timer--;
    const el = document.querySelector('.lutar');
    if (el) {
      el.querySelector('.tnum').textContent = UI.timer;
      el.style.setProperty('--tf', UI.timer / UI.timerMax);
      el.classList.toggle('low', UI.timer <= 10);
      const pv = $('.pavio');
      if (pv) { pv.classList.toggle('low', UI.timer <= 10); pv.style.setProperty('--pv', Math.max(0, UI.timer - 1) / 10); }
    }
    if (UI.timer <= 5 && UI.timer > 0) SFX.tick();
    if (UI.timer <= 0) endHumanTurn();
  }, 1000);
}

function endHumanTurn() {
  if (UI.phase !== 'recruit') return;
  clearInterval(UI.interval);
  UI.phase = 'combat';
  closeModal(); fechaFicha();
  FX.leave('.counter .card, .counter-head, .marcas, .grim, .mesa-tab, .relic-dock, .hud');
  Scene.duelo(G.vira.realm);
  const p = G.human;
  if (p.gold > 0) { const g = $('#hud-gold'); if (g) FX.flyTo(g.getBoundingClientRect(), '#hud-treasury', { count: Math.min(6, p.gold), kind: 'coin' }); }
  for (const pl of alivePlayers()) endTurn(pl);
  const results = resolveCombats();
  const res = results.human;
  if (res) {
    const you = res.a.isHuman ? res.a : res.b, opp = res.a.isHuman ? res.b : res.a;
    G.log.push({ round: G.round, kind: 'combat', text: `Combate contra ${opp.name}: ${you.lastResult || 'empate'}${res.loser === you ? ` (−${res.dmg} vida)` : res.winner === you ? ` (causou ${res.dmg})` : ''}`,
      gold: 0, ether: { ...you.ether }, treasury: you.treasury });
    setTimeout(() => playReplay(G.replays[G.replays.length - 1], () => (G.over ? gameOver() : nextRound())), 350);
  } else {
    G.over ? gameOver() : nextRound();
  }
}

// ───────────────────────────── replay de combate animado
function playReplay(rep, onDone, fromLivro = false) {
  const el = document.createElement('div');
  el.className = 'combat-view';
  document.body.appendChild(el);
  document.body.classList.add('in-combat');
  FX.resetVideos();
  const campo = rep.vira || G.vira.realm;
  let i = 0, paused = false, done = false, t = null;
  const youKey = rep.you, oppKey = youKey === 'A' ? 'B' : 'A';
  const youName = youKey === 'A' ? rep.aName : rep.bName, oppName = youKey === 'A' ? rep.bName : rep.aName;
  const phs = { A: evaluatePoker(rep.frames[0].A), B: evaluatePoker(rep.frames[0].B) };
  if (!rep.odds) {
    const N = 300, res = { A: 0, B: 0, tie: 0 };
    const A0 = rep.frames[0].A, B0 = rep.frames[0].B;
    for (let k = 0; k < N; k++) res[simulateCombat(A0, B0, { seed: 7919 * (k + 1) }).winner]++;
    rep.odds = { win: res[youKey] / N, tie: res.tie / N, lose: res[oppKey] / N };
  }
  const firstHl = (rep.frames.find(f => f.hl && f.hl.first) || {}).hl;
  const sum = arr => arr.reduce((a, m) => ({ atk: a.atk + Math.max(0, m.atk), hp: a.hp + Math.max(0, m.hp), n: a.n + 1 }), { atk: 0, hp: 0, n: 0 });
  const pct = v => Math.round(v * 100) + '%';

  function frameHTML(f, final) {
    const hl = f.hl || {};
    const row = arr => arr.map(m => {
      let cls = '';
      if (hl.def === m.cuid) cls = 'hl-def';
      else if (hl.src === m.cuid || hl.src2 === m.cuid) cls = 'hl-src';
      return minionCard({ ...m, uid: m.cuid }, 'combat', { cls });
    }).join('') || '<span class="note">—</span>';
    const res = rep.result === 'vitória' ? 'win' : rep.result === 'derrota' ? 'lose' : 'tie';
    const lit = hl.poker ? hl.side : null;
    const pk = (key, who, side) => {
      const ph = phs[key];
      const bars = '<i></i>'.repeat(ph.hand.rank) + '<i class="off"></i>'.repeat(9 - ph.hand.rank);
      return `<div class="pk pk-${side} ${ph.hand.rank ? 'r' + ph.hand.rank : 'none'} ${lit === key ? 'lit' : ''}">
        <small>${who}</small>${firstHl && firstHl.first === key ? `<span class="pk-first" title="Quem ataca primeiro">⚑ começa<i> · ${esc(firstHl.why)}</i></span>` : ''}<b>${ph.hand.name}</b><span class="pk-bars" title="força da mão">${bars}</span>
        ${ph.cards.length ? `<span class="chips">${ph.cards.map(chipOf).join('')}</span>` : ''}
        ${ph.hand.rank ? `<span class="pk-txt">${esc(ph.hand.text)}</span>` : '<span class="pk-txt">Sem combinação: nenhum bônus.</span>'}</div>`;
    };
    const me = sum(f[youKey]), foe = sum(f[oppKey]);
    const powMe = me.atk + me.hp, powFoe = foe.atk + foe.hp, share = powMe + powFoe ? powMe / (powMe + powFoe) : 0.5;
    const o = rep.odds;
    const score = `<div class="score">
      <div class="sc-side me"><span class="sc-n">${me.n}<small>cartas</small></span><span class="sc-a" title="Ataque total">${me.atk}<small>ataque</small></span><span class="sc-h" title="Vida total">${me.hp}<small>vida</small></span></div>
      <div class="sc-mid">
        <div class="sc-bar" title="Força na mesa (ataque + vida)"><i style="width:${(share * 100).toFixed(1)}%"></i><b style="left:${(share * 100).toFixed(1)}%"></b></div>
        <div class="sc-odds" title="Chance calculada antes da luta (300 simulações)"><span class="w">${pct(o.win)}<i> vitória</i></span><span class="t">${pct(o.tie)}<i> empate</i></span><span class="l">${pct(o.lose)}<i> derrota</i></span></div>
      </div>
      <div class="sc-side foe"><span class="sc-h" title="Vida total">${foe.hp}<small>vida</small></span><span class="sc-a" title="Ataque total">${foe.atk}<small>ataque</small></span><span class="sc-n">${foe.n}<small>cartas</small></span></div>
    </div>`;
    return `${score}${pk(youKey, 'Você', 'me')}${pk(oppKey, esc(oppName), 'foe')}
      <div class="title">${rIcon(campo)}<b>Reino ${campo === 'ar' || campo === 'fogo' ? 'do' : 'da'} ${REALMS[campo].name}</b><small>Rodada ${rep.round}</small></div>
      <div class="side-name">${esc(oppName)}</div>
      <div class="crow far">${row(f[oppKey])}</div>
      <div class="mid"><div class="cnote">${final ? `<span class="banner ${res}">${rep.result.toUpperCase()}</span>${rep.dmg && rep.result !== 'empate' ? `<div class="note" style="font-size:14px;margin-top:8px">${rep.result === 'vitória' ? 'causou' : 'sofreu'} ${rep.dmg} de dano</div>` : ''}` : esc(f.note)}</div></div>
      <div class="crow near">${row(f[youKey])}</div>
      <div class="side-name">${esc(youName)}</div>
      <div class="ctrl ${paused ? 'pausado' : ''}">
        ${[1, 2, 4].map(s => `<button class="btn sm ${UI.speed === s ? 'gold' : ''}" data-sp="${s}">${s}×</button>`).join('')}
        <button class="btn sm" data-c="pause">${paused ? 'Continuar' : 'Pausar'}</button>
        <button class="btn sm" data-c="prev">◂<i> passo</i></button><button class="btn sm" data-c="next"><i>passo </i>▸</button>
        ${final ? `<button class="btn cast" data-c="close">${fromLivro ? 'Fechar' : (G.over ? 'Resultado' : 'Próxima rodada')}</button>` : '<button class="btn sm" data-c="skip">Pular ⏭</button>'}
      </div>`;
  }

  // celular: carta do maior tamanho que cabe nos dois lados, sem mudar no meio da luta
  const maior = k => Math.max(3, ...rep.frames.map(f => f[k].length));
  const cheio = [maior(oppKey), maior(youKey)];
  function medeDuelo() {
    if (!emPe()) return;
    const f = encaixa(innerWidth - 20, innerHeight - seguroTopo() - 262, ...cheio);
    Object.entries({ cwd: f.w.toFixed(1) + 'px', cf: f.ca, cn: f.cb, rf: f.ra, rn: f.rb }).forEach(([k, v]) => el.style.setProperty('--' + k, v));
  }
  function draw(animate) {
    medeDuelo();
    const prevRects = new Map();
    el.querySelectorAll('.card[data-key]').forEach(c => prevRects.set(c.dataset.key, { rect: c.getBoundingClientRect(), realm: c.dataset.realm, shield: c.classList.contains('shield') }));
    const f = rep.frames[i];
    el.innerHTML = frameHTML(f, done);
    if (!animate) return;
    const hl = f.hl || {};
    const now = new Map();
    el.querySelectorAll('.card[data-key]').forEach(c => now.set(c.dataset.key, c));
    // mortos estilhaçam, invocados surgem
    prevRects.forEach((b, k) => { if (!now.has(k)) { FX.shatter(b.rect, FX.REALM_HEX[b.realm] || '#43f0d0'); SFX.death(); } });
    now.forEach((c, k) => {
      const b = prevRects.get(k);
      if (!b && i > 0) { c.animate([{ transform: 'scale(.3) translateY(20px)', opacity: 0, filter: 'brightness(3)' }, { transform: 'none', opacity: 1, filter: 'brightness(1)' }], { duration: 420 / UI.speed, easing: 'cubic-bezier(.2,.9,.3,1.2)' }); SFX.summon(); }
      else if (b) {
        const r = c.getBoundingClientRect(), dx = b.rect.left - r.left, dy = emPe() ? b.rect.top - r.top : 0;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 300 / UI.speed, easing: 'ease-out' });
        if (b.shield && !c.classList.contains('shield')) { FX.burst(c, '#fff0aa'); SFX.shield(); }
      }
    });
    if (hl.atk && now.get('c' + hl.atk) && now.get('c' + hl.def)) {
      const a = now.get('c' + hl.atk), d = now.get('c' + hl.def);
      SFX.swing();
      Scene.hand(f[youKey].some(m => m.cuid === hl.atk) ? 'push' : 'recuo');
      FX.attack(a, d, UI.speed, () => {
        SFX.hit();
        if (hl.dmgD) d.insertAdjacentHTML('beforeend', `<div class="dmg">-${hl.dmgD}</div>`);
        if (hl.dmgA) a.insertAdjacentHTML('beforeend', `<div class="dmg">-${hl.dmgA}</div>`);
      });
    } else if (hl.src) {
      const s = now.get('c' + hl.src);
      if (s) { FX.burst(s, FX.REALM_HEX[s.dataset.realm] || '#b69cff'); }
      if (/Vapor|Incêndio|Magma|Tempestade|Florescer|Areia|Éter/.test(f.note)) SFX.reaction(); else SFX.spell();
    } else if (/Reação do Éter/.test(f.note)) { SFX.reaction(); }
    if (hl.poker) { (hl.pokerCards || []).forEach(cu => { const c = now.get('c' + cu); if (c) FX.burst(c, '#43f0d0'); }); const nm = (POKER_HANDS.find(h => h.id === hl.poker) || {}).name; FX.floatText(innerWidth / 2, hl.side === youKey ? innerHeight * 0.66 : innerHeight * 0.3, nm, 'big'); SFX.triple(); }
    if (done) {
      if (rep.result === 'vitória') { SFX.win(); Scene.hand('cast'); FX.particles(innerWidth / 2, innerHeight / 2, { color: '#43f0d0', count: 40, spread: 260, size: 6, shape: 'shard', dur: 1200 }); }
      else if (rep.result === 'derrota') { SFX.lose(); Scene.hand('slam'); }
    }
  }

  const delayFor = f => ((f.hl && f.hl.poker) ? 1400 : (f.hl && f.hl.atk) ? 900 : f.note && f.note.includes('morre') ? 620 : 700) / UI.speed;
  function step() {
    if (paused) return;
    if (i < rep.frames.length - 1) { i++; if (i === rep.frames.length - 1) done = true; draw(true); t = setTimeout(step, delayFor(rep.frames[i]) + FX.takePending()); }
    else if (!fromLivro) t = setTimeout(() => { if (document.body.contains(el) && !paused) close(); }, 3000);
  }
  function close() { clearTimeout(t); el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250 }).onfinish = () => { el.remove(); document.body.classList.remove('in-combat'); if (fromLivro) document.body.classList.remove('camera'); onDone && onDone(); }; }
  if (fromLivro) Scene.duelo(campo);
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    SFX.click();
    if (b.dataset.sp) { UI.speed = +b.dataset.sp; draw(false); return; }
    const c = b.dataset.c;
    if (c === 'close') return close();
    if (c === 'skip') { clearTimeout(t); i = rep.frames.length - 1; done = true; draw(true); return; }
    if (c === 'pause') { paused = !paused; clearTimeout(t); draw(false); if (!paused) step(); return; }
    if (c === 'next' || c === 'prev') { paused = true; clearTimeout(t); i = Math.max(0, Math.min(rep.frames.length - 1, i + (c === 'next' ? 1 : -1))); done = i === rep.frames.length - 1; draw(c === 'next'); }
  });
  draw(false);
  t = setTimeout(step, 800 / UI.speed);
}

// ───────────────────────────── Livro da Partida / fim
function openModal(html) { const m = $('#modal'); m.innerHTML = html; m.hidden = false; }
function closeModal() { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; }

function livro(tab = 'tempo') {
  const p = G.human;
  let body = '';
  if (tab === 'tempo') {
    body = G.log.map(l => l.kind === 'round'
      ? `<div class="logrow round"><span>${esc(l.text)}</span><span class="res">${l.gold} ouro · Tesouro ${l.treasury}</span></div>`
      : `<div class="logrow"><span>${esc(l.text)}</span><span class="res">${l.gold} ouro · ${REALM_ORDER.map(r => l.ether[r] + ' ' + REALMS[r].name[0]).join(' ')}</span></div>`).join('') || '<p class="note">Nada ainda.</p>';
  } else if (tab === 'combates') {
    body = G.replays.map((r, i) => `<div class="logrow"><span>Rodada ${r.round}: ${esc(r.aName)} × ${esc(r.bName)} · <b>${r.result}</b>${r.dmg ? ` (${r.dmg} de dano)` : ''}</span>
      <button class="btn sm" data-act="replay" data-i="${i}">Rever ▸</button></div>`).join('') || '<p class="note">Nenhum combate ainda.</p>';
  } else {
    const st = p.stats;
    body = `<div class="grid2"><div>
      <div class="kv"><span>Colocação</span><b>${p.placement ? p.placement + 'º' : 'em jogo'}</b></div>
      <div class="kv"><span>Rodadas</span><b>${G.round}</b></div>
      <div class="kv"><span>Ouro gasto</span><b>${st.goldSpent}</b></div>
      <div class="kv"><span>Compras / vendas / queimas</span><b>${st.bought} / ${st.sold} / ${st.burned}</b></div>
      <div class="kv"><span>Feitiços conjurados</span><b>${st.spells}</b></div>
      <div class="kv"><span>EVOs</span><b>${st.triples}</b></div>
      <div class="kv"><span>Renovações</span><b>${st.rerolls}</b></div>
      <div class="kv"><span>Subidas de Taverna</span><b>${st.ups} (nível ${p.tier})</b></div>
      <div class="kv"><span>Giro (vendas ÷ compras)</span><b>${st.bought ? Math.round(st.sold / st.bought * 100) : 0}%</b></div>
      </div><div><div class="label">Curva de patrimônio</div><div style="height:8px"></div>${worthChart(420, 220)}</div></div>`;
  }
  const tabs = [['tempo', 'Linha do tempo'], ['combates', 'Combates'], ['raiox', 'Raio-X']];
  openModal(`<div class="box pane"><div style="display:flex;align-items:center;gap:12px"><h2>Livro da Partida</h2><div style="flex:1"></div><button class="btn sm" data-act="close-modal">Fechar</button></div>
    <div class="sub">Tudo o que aconteceu, carta a carta · semente ${G.seed}</div>
    <div class="tabs" style="margin-bottom:10px">${tabs.map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-act="livro-tab" data-tab="${k}">${n}</button>`).join('')}</div>${body}</div>`);
}

function gameOver() {
  UI.phase = 'over';
  clearInterval(UI.interval);
  const p = G.human;
  const place = p.placement || 1;
  app.innerHTML = `<div class="splash"><div class="box pane" style="max-width:900px">
    <h2 style="font-size:40px;text-align:center">${place === 1 ? 'Vitória' : `${place}º lugar`}</h2>
    <div class="sub" style="text-align:center">${place === 1 ? 'Último Feiticeiro de pé.' : place <= 4 ? 'Top 4. Boa leitura de mesa.' : 'Eliminado. Abra o Livro e veja onde a partida virou.'} · ${G.round} rodadas</div>
    ${worthChart(820, 240)}
    <div style="display:flex;gap:10px;justify-content:center;margin-top:18px">
      <button class="btn" data-act="livro">Abrir o Livro da Partida</button>
      <button class="btn cast" data-act="again">Nova partida</button>
    </div></div></div>`;
  if (place <= 4) { SFX.win(); FX.particles(innerWidth / 2, innerHeight / 3, { color: '#f1c35a', count: 60, spread: 400, size: 7, shape: 'shard', dur: 1600 }); } else SFX.lose();
}

function showDiscover(opts) {
  if (!opts || !opts.length) { render(); return; }
  openModal(`<div class="box pane" data-locked="1" style="max-width:600px;text-align:center"><h2>Descoberta</h2><div class="sub">Escolha uma carta de nível ${CARD_BY_ID[opts[0]].tier}.</div>
    <div class="choices" style="padding:14px 0">${opts.map(id => minionCard({ ...CARD_BY_ID[id], uid: 0, golden: false }, 'disc', { act: 'discover', key: 'd' + id })).join('')}</div></div>`);
}

// ───────────────────────────── ações com animação
function doAction(fn, failMsg, fx = {}) {
  const before = FX.snapshot();
  const r = fn();
  if (!r) { SFX.error(); toast(failMsg); return r; }
  render();
  FX.transition(before, fx);
  if (fx.sound) SFX[fx.sound]();
  if (fx.kind === 'buy') Scene.hand('grab'); else if (fx.kind === 'play') Scene.hand('push');
  queueEvo();
  return r;
}

// 3 cópias do mesmo lacaio (mão + arena) viram 1 EVO na hora, com a recompensa de descobrir 1 carta do nível +1
function queueEvo() {
  const p = G.human;
  if (UI.evoBusy || UI.phase !== 'recruit' || !triplesAvailable(p).length) return;
  UI.evoBusy = true;
  setTimeout(() => {
    UI.evoBusy = false;
    const id = UI.phase === 'recruit' && triplesAvailable(p)[0];
    if (!id) return;
    const opts = doAction(() => ACTIONS.fuse(p, id), 'Não deu para evoluir', { kind: 'fuse', sound: 'triple' });
    if (!opts) return;
    FX.floatText(innerWidth / 2, innerHeight * 0.42, 'EVO!', 'evo big');
    const evoEl = [...document.querySelectorAll('.card.golden')].find(e => e.dataset.card === id);
    if (evoEl) { evoEl.classList.add('evo-up'); setTimeout(() => FX.burst(evoEl, '#b46bff', true), 700); setTimeout(() => FX.particles(evoEl.getBoundingClientRect().left + evoEl.offsetWidth / 2, evoEl.getBoundingClientRect().top + evoEl.offsetHeight / 2, { color: '#c48bff', count: 34, spread: 120, size: 6, rise: 80, shape: 'shard', dur: 1100 }), 750); }
    setTimeout(() => showDiscover(opts), 1500);
  }, 480);
}
function doReroll() {
  if (!doAction(() => ACTIONS.reroll(G.human), 'Ouro insuficiente para renovar', { kind: 'reroll', sound: 'reroll' })) return;
  FX.flip('.d-roll .disc svg'); Scene.hand('sweep');
}
function toggleGrim() {
  const x0 = $('.counter')?.getBoundingClientRect().left;
  UI.grim = !UI.grim; UI.grimAnim = UI.grim; SFX.page(); render(); UI.grimAnim = false;
  // a mesa desliza para abrir espaço ao livro
  const dx = x0 - $('.counter')?.getBoundingClientRect().left;
  if (Math.abs(dx) > 1 && innerWidth > 760) document.querySelectorAll('.counter, .arena, .counter-head, .handwrap').forEach(el => el.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.85,.3,1)' }));
}
const keyRect = key => { const e = document.querySelector(`[data-key="${key}"]`); return e ? e.getBoundingClientRect() : null; };

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const p = G.human;
  const uid = +el.dataset.uid;
  e.stopPropagation();
  switch (act) {
    case 'hero-pick': {
      const sp = el.closest('.splash');
      if (sp.classList.contains('escolheu')) return;
      SFX.unlock(); SFX.upgrade();
      sp.classList.add('escolheu'); el.classList.add('chosen');
      setTimeout(() => Scene.gate(() => beginGame(el.dataset.id)), 480);
      return;
    }
    case 'again': closeModal(); return menu();
    case 'livro': SFX.click(); return livro();
    case 'livro-tab': SFX.click(); return livro(el.dataset.tab);
    case 'close-modal': closeModal(); return render();
    case 'replay': { const rep = G.replays[+el.dataset.i]; closeModal(); return playReplay(rep, () => livro('combates'), true); }
    case 'discover': { const id = el.dataset.card; const before = FX.snapshot(); ACTIONS.discover(p, id); closeModal(); render(); FX.transition(before, {}); SFX.buy(); queueEvo(); return; }
    case 'sound': { const m = SFX.toggle(); if (!m) SFX.click(); return render(); }
  }
  if (UI.phase !== 'recruit') return;
  switch (act) {
    case 'end': SFX.click(); return endHumanTurn();
    case 'timer': UI.timerOn = !UI.timerOn; SFX.click(); return render();
    case 'mesa': UI.mesaOpen = !UI.mesaOpen; SFX.click(); return render();
    case 'grim': return toggleGrim();
    case 'marca': return UI.grim && UI.tab !== el.dataset.tab ? (UI.tab = el.dataset.tab, SFX.page(), render()) : (UI.tab = el.dataset.tab, toggleGrim());
    case 'ctier': UI.compTier = +el.dataset.t; SFX.click(); return render();
    case 'tab': UI.tab = el.dataset.tab; SFX.click(); return render();
    case 'ftier': UI.fTier = el.dataset.val; return render();
    case 'frealm': UI.fRealm = el.dataset.val || null; return render();
    case 'ftribe': UI.fTribe = el.dataset.val || null; return render();
    case 'fwish': UI.onlyWish = !UI.onlyWish; return render();
    case 'wish': { const id = el.dataset.id; p.wishlist.has(id) ? p.wishlist.delete(id) : p.wishlist.add(id); SFX.pin(); return render(); }
    case 'reroll': return doReroll();
    case 'upgrade': {
      const r = doAction(() => ACTIONS.upgrade(p), 'Ouro insuficiente para subir', { sound: 'upgrade' });
      if (r) { const t = $('#btn-up'); if (t) FX.burst(t, '#43f0d0', true); FX.flip('.d-up .disc'); Scene.hand('slam'); FX.quake(5); FX.floatText(innerWidth / 2, innerHeight * 0.4, `Taverna ${p.tier}`, 'big'); }
      return;
    }
    case 'hero': {
      const hero = HEROES.find(h => h.id === p.hero);
      const shopBefore = new Map(p.shop.map(s => [s.uid, keyRect('s' + s.uid)]));
      const relicEl = $('#relic');
      const before = FX.snapshot();
      const ok = ACTIONS.heroPower(p);
      if (!ok) { SFX.error(); return toast('Relíquia indisponível'); }
      const cut = [...shopBefore.keys()].find(u => !p.shop.some(s => s.uid === u));
      FX.relicFx(hero.relic, relicEl, cut ? shopBefore.get(cut) : null);
      if (hero.relic === 'adaga') {
        SFX.swing();
        setTimeout(() => { render(); FX.transition(before, { kind: 'burn' }); SFX.burn(); }, 380);
      } else { render(); FX.transition(before, { kind: 'reroll' }); SFX.reroll(); SFX.upgrade(); }
      return;
    }
    case 'buy': {
      const ringOn = hasHero(p, 'h-agua') && !p.firstBuyDone;
      const su = uid || +el.closest('.card').dataset.uid;
      const fromRect = keyRect('s' + su);
      const r = doAction(() => ACTIONS.buy(p, su), p.hand.length >= CONFIG.handSize ? 'Mão cheia' : 'Ouro insuficiente', { kind: 'buy', fromRect, fromKey: 's' + su, sound: 'buy' });
      if (r && ringOn) FX.relicFx('anel', $('#relic'));
      if (r && fromRect) { const g = $('#hud-gold'); if (g) FX.flyTo(g.getBoundingClientRect(), `[data-key="m${r.uid}"]`, { count: 2, kind: 'coin' }); SFX.coin(); }
      return;
    }
    case 'freeze': {
      const r = doAction(() => ACTIONS.freeze(p), 'Nada para congelar', { sound: 'pin' });
      FX.flip('.d-ice .disc');
      if (r === 'on') { document.querySelectorAll('.counter .card').forEach((c, i) => setTimeout(() => FX.burst(c, '#bfe9ff'), i * 60)); Scene.hand('slam'); toast('Taverna congelada: estas cartas ficam para a próxima rodada'); }
      return;
    }
    case 'freezecard': {
      const sh = p.shop.find(x => x.uid === uid), c = sh && CARD_BY_ID[sh.id];
      const r = doAction(() => ACTIONS.freezeCard(p, uid), c ? `Congelar custa ${CONFIG.freezeCardEther} Éter de ${REALMS[c.realm].name}` : 'Não deu para congelar', { sound: 'pin' });
      if (r === 'on') { const e = document.querySelector(`[data-key="s${uid}"]`); if (e) FX.burst(e, '#bfe9ff', true); }
      return;
    }
    case 'burnshop': return doAction(() => ACTIONS.burnShop(p, uid), 'Queimar da loja custa 1 ouro', { kind: 'burn', sound: 'burn' });
    case 'play': {
      const r = doAction(() => ACTIONS.play(p, uid), 'Arena cheia', { kind: 'play', key: 'm' + uid, sound: 'play' });
      const m = r && p.board.find(x => x.uid === uid);
      if (m && m.realm === 'terra' && hasHero(p, 'h-terra')) {
        FX.relicFx('amuleto', $('#relic'));
        if (p.terraPlayed % 3 === 0) { SFX.triple(); FX.floatText(innerWidth / 2, innerHeight * 0.45, 'Ascensão!', 'big'); }
      }
      return;
    }
    case 'sell': return doAction(() => ACTIONS.sell(p, uid), 'Não deu para vender', { kind: 'sell', sound: 'sell' });
    case 'burn': return doAction(() => ACTIONS.burn(p, uid), 'Não deu para queimar', { kind: 'burn', sound: 'burn' });
    case 'mago': {
      const fromRect = keyRect(el.dataset.key);
      return doAction(() => ACTIONS.buyMago(p), p.hand.length >= CONFIG.handSize ? 'Mão cheia' : `O Mago custa ${MAGO_COST} ouro`, { kind: 'buy', fromRect, fromKey: el.dataset.key, sound: 'spell' });
    }
    case 'spellbuy': {
      const fromRect = keyRect('p' + uid);
      return doAction(() => ACTIONS.buySpell(p, uid), 'Éter insuficiente', { kind: 'buy', fromRect, fromKey: 'p' + uid, sound: 'spell' });
    }
    case 'cast': {
      const it = p.hand.find(x => x.uid === uid);
      const sp = SPELL_BY_ID[it.spell];
      if (sp.target) { if (!p.board.length) { SFX.error(); return toast('Precisa de um lacaio na arena'); } UI.targeting = uid; SFX.spell(); return render(); }
      const r = doAction(() => ACTIONS.cast(p, uid), 'Não deu para conjurar', { sound: 'spell' });
      if (r) { const a = $('.arena'); if (a) FX.burst(a, '#b69cff'); }
      return;
    }
    case 'target': {
      const spellUid = UI.targeting; UI.targeting = null;
      const ok = doAction(() => ACTIONS.cast(p, spellUid, uid), 'Alvo inválido para esse feitiço', { sound: 'spell' });
      UI.targeting = null; render();
      if (ok) { const c = document.querySelector(`[data-key="m${uid}"]`); if (c) FX.burst(c, '#b69cff', true); }
      return;
    }
    case 'cancel': UI.targeting = null; return render();
    case 'left': case 'right': {
      const i = p.board.findIndex(m => m.uid === uid);
      const to = act === 'left' ? i - 1 : i + 1;
      if (i < 0 || to < 0 || to >= p.board.length) return;
      return doAction(() => ACTIONS.move(p, uid, to), '', { sound: 'click' });
    }
    case 'fuse': return queueEvo();
  }
});

document.addEventListener('keydown', e => {
  if (UI.phase !== 'recruit' || !$('#modal').hidden) return;
  const p = G.human;
  const k = e.key.toLowerCase();
  if (k === 'r') doReroll();
  else if (k === 'u') { const b = $('#btn-up'); if (b) b.click(); }
  else if (k === 'e') endHumanTurn();
  else if (k === 'g') toggleGrim();
  else if (k === 'f') { const b = document.querySelector('[data-act="freeze"]'); if (b) b.click(); }
  else if (e.key === 'Escape' && UI.targeting) { UI.targeting = null; render(); }
});

// ───────────────────────────── segurar e arrastar (mouse e toque)
// loja ↓ compra · loja ↑ queima · sua carta → balcão vende · sua carta ↑ queima · mão → arena joga · arena ↔ reordena
const PD = { st: null, justDragged: false };
const rectOf = sel => { const e = document.querySelector(sel); return e ? e.getBoundingClientRect() : null; };
const inside = (r, x, y) => r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;

function dragZone(x, y, src) {
  const counter = rectOf('.counter'), arena = rectOf('.arena');
  if (!counter || !arena) return null;
  if (y < counter.top - 4) return 'burn';
  if (y <= counter.bottom) return src === 'shop' || src === 'spellshop' ? null : 'sell';
  return y <= arena.bottom ? 'board' : 'hand';
}
// a carta na mão inclina conforme a velocidade do gesto
function dragPose(st) {
  st.ghost.style.transform = `translate(${st.x - st.dx}px, ${st.y - st.dy}px) perspective(620px) rotateX(${st.rx}deg) rotateY(${st.ry}deg) rotate(${st.ry / 5}deg) scale(1.12)`;
}
function dragLoop() {
  const st = PD.st;
  if (!st || !st.on) return;
  st.rx += (st.trx - st.rx) * 0.22; st.ry += (st.try - st.ry) * 0.22;
  st.trx *= 0.84; st.try *= 0.84;
  dragPose(st);
  requestAnimationFrame(dragLoop);
}
// abre espaço na fileira onde a carta vai cair
function openGap(st, alvo) {
  const k = alvo ? alvo.idx + '/' + alvo.fila[0] : null;
  if (st.gap === k) return;
  st.gap = k;
  const w = st.slots.length ? st.slots[0].w * (emPe() ? 0.3 : 0.58) : 0;
  st.slots.forEach((s, i) => { s.el.style.translate = !alvo || s.el === st.card || !alvo.fila.includes(i) ? '' : `${i < alvo.idx ? -w : w}px 0`; });
}
const ZONE_TEXT = {
  shop: { board: 'Comprar e jogar', hand: 'Comprar', burn: 'Queimar · 1 ouro → Éter' },
  spellshop: { board: 'Comprar', hand: 'Comprar' },
  hand: { board: 'Jogar', sell: 'Vender', burn: 'Queimar → Éter' },
  board: { board: 'Mover', sell: 'Vender', burn: 'Queimar → Éter', hand: '' },
  spell: { board: 'Conjurar', burn: 'Queimar → Éter' },
};

// posição na arena sob o ponteiro: acha a fileira mais perto (no celular são duas) e depois a vaga nela
function boardSpot(st, x, y) {
  if (!st.slots.length) return { idx: 0, fila: [] };
  const perto = st.slots.reduce((a, b) => (Math.abs(b.cy - y) < Math.abs(a.cy - y) ? b : a));
  const fila = st.slots.map((s, i) => i).filter(i => Math.abs(st.slots[i].cy - perto.cy) < perto.w * 0.7);
  const i = fila.find(k => x < st.slots[k].cx);
  return { idx: i === undefined ? fila[fila.length - 1] + 1 : i, fila };
}

document.addEventListener('pointerdown', e => {
  if (UI.phase !== 'recruit' || e.button > 0 || UI.targeting) return;
  if (e.target.closest('button')) return;
  const card = e.target.closest('.card');
  if (!card || !card.closest('.counter, .arena, .hand')) return;
  let src = card.dataset.zone;
  if (card.classList.contains('spell') && src === 'hand') src = 'spell';
  if (card.dataset.mago) src = 'spellshop';
  PD.st = { card, src, uid: +card.dataset.uid, x0: e.clientX, y0: e.clientY, on: false, ghost: null, id: e.pointerId };
  hideInspector();
});

document.addEventListener('pointermove', e => {
  const st = PD.st;
  if (!st || e.pointerId !== st.id) return;
  if (!st.on) {
    if (Math.hypot(e.clientX - st.x0, e.clientY - st.y0) < 8) return;
    st.on = true;
    const r = st.card.getBoundingClientRect();
    st.dx = st.x0 - r.left; st.dy = st.y0 - r.top + (e.pointerType === 'touch' ? r.height * 0.42 : 0); // no toque a carta sobe para o dedo não tapar
    const g = st.card.cloneNode(true);
    g.classList.add('pd-ghost'); g.classList.remove('sel');
    g.style.width = r.width + 'px'; g.style.height = r.height + 'px';
    document.body.appendChild(g);
    st.ghost = g;
    g.style.setProperty('--cw', r.width / (st.card.matches(':hover') && st.src === 'hand' ? 1.14 : 1) + 'px');
    st.rx = st.ry = st.trx = st.try = 0; st.lx = e.clientX; st.ly = e.clientY;
    st.slots = [...document.querySelectorAll('.arena .card[data-zone="board"]')].map(el => { const q = el.getBoundingClientRect(); return { el, cx: q.left + q.width / 2, cy: q.top + q.height / 2, w: q.width }; });
    st.gap = null;
    requestAnimationFrame(dragLoop);
    st.card.classList.add('pd-src');
    document.body.classList.add('pdrag', 'pd-' + st.src);
    $('#tip').hidden = true;
    let bar = $('#pd-burn');
    if (!bar) { bar = document.createElement('div'); bar.id = 'pd-burn'; document.body.appendChild(bar); }
    bar.innerHTML = `${ICON.burn()}<span>${st.src === 'shop' ? 'Solte aqui para queimar · 1 ouro → Éter' : 'Solte aqui para queimar → Éter'}</span>`;
    SFX.click();
  }
  const x = e.clientX, y = e.clientY;
  const lim = v => Math.max(-38, Math.min(38, v));
  st.try = lim(st.try + (x - st.lx) * 1.5); st.trx = lim(st.trx - (y - st.ly) * 1.5);
  st.lx = st.x = x; st.ly = st.y = y;
  dragPose(st);
  const z = dragZone(x, y, st.src);
  const label = (ZONE_TEXT[st.src] || {})[z];
  st.zone = label === undefined ? null : z;
  document.body.dataset.pdz = st.zone || '';
  st.alvo = boardSpot(st, x, y);
  openGap(st, st.zone === 'board' && ['shop', 'hand', 'board'].includes(st.src) ? st.alvo : null);
  st.ghost.dataset.hint = label || '';
  st.ghost.classList.toggle('has-hint', !!label);
  // feitiço: realça o alvo
  document.querySelectorAll('.pd-target').forEach(c => c.classList.remove('pd-target'));
  if (st.src === 'spell') { st.ghost.style.visibility = 'hidden'; const under = document.elementFromPoint(x, y); st.ghost.style.visibility = ''; const t = under && under.closest('.arena .card[data-zone="board"]'); if (t) t.classList.add('pd-target'); st.target = t ? +t.dataset.uid : null; }
  e.preventDefault();
}, { passive: false });

function endDrag(e) {
  const st = PD.st;
  if (!st || (e && e.pointerId !== st.id)) return;
  PD.st = null;
  if (!st.on) return;
  UI.insMute = Date.now() + 1100;
  PD.justDragged = true; setTimeout(() => { PD.justDragged = false; }, 50);
  openGap(st, null);
  st.ghost.remove();
  st.card.classList.remove('pd-src');
  document.body.classList.remove('pdrag', 'pd-' + st.src);
  delete document.body.dataset.pdz;
  document.querySelectorAll('.pd-target').forEach(c => c.classList.remove('pd-target'));
  if (!e || e.type === 'pointercancel') return;
  dropCard(st, st.zone);
}
document.addEventListener('pointerup', endDrag);
document.addEventListener('pointercancel', endDrag);
// um arrasto não vira clique
document.addEventListener('click', e => { if (PD.justDragged) { e.stopPropagation(); e.preventDefault(); } }, true);

function dropCard(st, zone) {
  const p = G.human, uid = st.uid;
  if (!zone) return;
  const idx = st.alvo ? st.alvo.idx : 0;
  if (st.src === 'shop') {
    if (zone === 'burn') return doAction(() => ACTIONS.burnShop(p, uid), 'Queimar da loja custa 1 ouro', { kind: 'burn', sound: 'burn' });
    const fromRect = keyRect('s' + uid);
    const ringOn = hasHero(p, 'h-agua') && !p.firstBuyDone;
    const m = doAction(() => ACTIONS.buy(p, uid), p.hand.length >= CONFIG.handSize ? 'Mão cheia' : 'Ouro insuficiente', { kind: 'buy', fromRect, fromKey: 's' + uid, sound: 'buy' });
    if (!m) return;
    SFX.coin();
    if (ringOn) FX.relicFx('anel', $('#relic'));
    if (zone === 'board' && p.board.length < CONFIG.boardSize) setTimeout(() => doAction(() => ACTIONS.play(p, m.uid, idx), 'Arena cheia', { kind: 'play', key: 'm' + m.uid, sound: 'play' }), 380);
    return;
  }
  if (st.src === 'spellshop') {
    const card = st.card;
    if (card.dataset.mago) return doAction(() => ACTIONS.buyMago(p), p.hand.length >= CONFIG.handSize ? 'Mão cheia' : `O Mago custa ${MAGO_COST} ouro`, { kind: 'buy', fromRect: keyRect(card.dataset.key), fromKey: card.dataset.key, sound: 'spell' });
    return doAction(() => ACTIONS.buySpell(p, uid), 'Éter insuficiente', { kind: 'buy', fromRect: keyRect('p' + uid), fromKey: 'p' + uid, sound: 'spell' });
  }
  if (st.src === 'spell') {
    if (zone === 'burn') return doAction(() => ACTIONS.burn(p, uid), 'Não deu para queimar', { kind: 'burn', sound: 'burn' });
    const it = p.hand.find(i => i.uid === uid); if (!it) return;
    const sp = SPELL_BY_ID[it.spell];
    if (sp.target && !st.target) { SFX.error(); return toast('Solte o feitiço em cima de um lacaio'); }
    const ok = doAction(() => ACTIONS.cast(p, uid, st.target), 'Alvo inválido para esse feitiço', { sound: 'spell' });
    if (ok) { const c = st.target && document.querySelector(`[data-key="m${st.target}"]`); FX.burst(c || $('.arena'), '#b69cff', !!c); }
    return;
  }
  // carta sua (mão ou arena)
  if (zone === 'sell') return doAction(() => ACTIONS.sell(p, uid), 'Não deu para vender', { kind: 'sell', sound: 'sell' });
  if (zone === 'burn') return doAction(() => ACTIONS.burn(p, uid), 'Não deu para queimar', { kind: 'burn', sound: 'burn' });
  if (zone === 'board' && st.src === 'hand') {
    const r = doAction(() => ACTIONS.play(p, uid, idx), 'Arena cheia', { kind: 'play', key: 'm' + uid, sound: 'play' });
    const m = r && p.board.find(b => b.uid === uid);
    if (m && m.realm === 'terra' && hasHero(p, 'h-terra')) FX.relicFx('amuleto', $('#relic'));
    return;
  }
  if (zone === 'board' && st.src === 'board') {
    const from = p.board.findIndex(m => m.uid === uid);
    let to = idx; if (from < to) to--;
    if (from !== to) doAction(() => ACTIONS.move(p, uid, to), '', { sound: 'click' });
  }
}

// ───────────────────────────── visor da carta: o livro aberto
// página da esquerda = só a ilustração · página da direita = a carta com tudo o que ela faz
const KW_HELP = {
  taunt: 'Provocar: inimigos precisam atacar esta carta primeiro.', shield: 'Escudo: ignora o primeiro dano.',
  windfury: 'Fúria dos Ventos: ataca duas vezes.', reborn: 'Renascer: volta com 1 de vida ao morrer.',
  poison: 'Veneno: destrói o que atingir.', magnetic: 'Magnetizar: funde-se a um Golem ao ser jogado.',
};
const BOOK_GEM = { ar: [17.1, 12.5], fogo: [33.9, 7.8], agua: [50, 6.1], terra: [65.6, 8], eter: [82.6, 12.7] }; // gemas do topo (%)
const SWORD = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2.5l-1 4.6-9 9-2.6-2.6 9-9zM6.2 13.4l4.4 4.4-1.5 1.5-1.4-1.4-2.6 2.6.1 1.2-1.3 1.3-2.2-2.2 1.3-1.3 1.2.1 2.6-2.6-1.4-1.4z"/></svg>';
const HEART = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.3L3.6 12.8A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 8.4 6.8z"/></svg>';

// tudo o que se sabe de uma carta na tela
function cardInfo(el) {
  const p = G.human;
  let art = '', artCls = '', realm = 'eter', name = '', l2 = '', l3 = '', l4 = '', c1 = '', c2 = '', c3 = '', body = '';
  if (el.dataset.mago) {
    art = "url('assets/cards/mago.png')"; name = 'Mago';
    l2 = `${ICON.eter('var(--eter)')} Coringa · Éter`; l3 = `Custa ${MAGO_COST} ouro`; l4 = 'Um por rodada';
    c3 = '<b class="bk-rk">✦</b>';
    body = '<p>Ganha um feitiço aleatório e −1 Éter em todos os feitiços nesta rodada.</p>';
  } else if (el.dataset.spell) {
    const sp = SPELL_BY_ID[el.dataset.spell];
    artCls = 'spell'; name = esc(sp.name);
    l2 = `${ICON.eter('var(--eter)')} Feitiço`; l3 = `Custa ${etherIcons(p ? spellCost(p, sp.id) : sp.cost)}`; l4 = sp.target ? 'Escolha um lacaio seu' : 'Efeito imediato';
    c3 = '<b class="bk-rk">✧</b>';
    body = `<p>${esc(sp.text)}</p>`;
  } else {
    const c = CARD_BY_ID[el.dataset.card]; if (!c) return null;
    const g = el.dataset.golden === '1';
    realm = c.realm; art = `url('${c.art}')`;
    const atk = el.querySelector('.atk') ? el.querySelector('.atk').textContent : c.atk;
    const hp = el.querySelector('.hp') ? el.querySelector('.hp').textContent : c.hp;
    const kws = [...el.querySelectorAll('.kw i')].map(i => i.title);
    const kwKeys = Object.keys(KEYWORDS).filter(k => kws.includes(KEYWORDS[k].name) || (!el.querySelector('.kw') && c.kw.includes(k)));
    const own = p ? [...p.board, ...p.hand].filter(m => !isSpell(m) && !m.golden && m.id === c.id).length : 0;
    name = `${esc(c.name)}${g ? ' <em class="bk-evo">EVO</em>' : ''}`;
    l2 = `${rIcon(c.realm)} ${TRIBES[c.tribe].name} de ${REALMS[c.realm].name}`;
    l3 = `Nível ${c.tier}${c.tribe === G.manilha ? ' · <b class="bk-man">Manilha</b>' : ''}${kwKeys.length ? ' · ' + kwKeys.map(k => KEYWORDS[k].name).join(', ') : ''}`;
    l4 = p ? `Estoque ${G.pool[c.id]}/${COPIES_BY_TIER[c.tier]} · aparece ${pctText(shopOdds(p, c.id))}` : '';
    c1 = `<span class="bk-a">${SWORD}<b>${atk}</b></span>`; c2 = `<span class="bk-h">${HEART}<b>${hp}</b></span>`; c3 = `<b class="bk-rk">${rankLabel(c.tribe)}</b>`;
    body = `<p>${esc(g ? evoText(c) : c.text)}</p>`;
    if (!g && own) body += `<p class="bk-evop"><b>EVO ${own}/3:</b> ${esc(evoText(c))}</p>`;
    if (c.tribe === G.manilha) body += `<p class="bk-small">Manilha da rodada: +${CONFIG.manilhaBuff}/+${CONFIG.manilhaBuff} no combate e custa ${p ? minionCost(p, c.id) : CONFIG.manilhaCost}.</p>`;
    kwKeys.forEach(k => { body += `<p class="bk-small">${KW_HELP[k]}</p>`; });
  }
  return { art, artCls, realm, name, l2, l3, l4, c1, c2, c3, body };
}
function bookHTML(el) {
  const d = cardInfo(el);
  if (!d) return '';
  const { art, artCls, realm, name, l2, l3, l4, c1, c2, c3, body } = d;
  const [gx, gy] = BOOK_GEM[realm];
  return `<div class="bk" style="--realm:var(--${realm})">
    <i class="bk-gem" style="left:${gx}%;top:${gy}%"></i>
    <div class="bk-art ${artCls}" ${art ? `style="background-image:${art}"` : ''}>${artCls === 'spell' ? ICON.sigil() : ''}</div>
    <div class="bk-bar b1"><span class="bk-name">${name}</span></div><div class="bk-bar b2">${l2}</div><div class="bk-bar b3">${l3}</div><div class="bk-bar b4">${l4}</div>
    <div class="bk-c c1">${c1}</div><div class="bk-c c2">${c2}</div><div class="bk-c c3">${c3}</div>
    <div class="bk-box">${body}</div></div>`;
}

function fitText(box) {
  if (!box) return;
  let fs = parseFloat(getComputedStyle(box).fontSize);
  while (box.scrollHeight > box.clientHeight + 1 && fs > 8) { fs -= 0.5; box.style.fontSize = fs + 'px'; }
}

function showInspector(el) {
  const ins = $('#inspect');
  const html = bookHTML(el);
  if (!html) return hideInspector();
  // o livro abre na metade da tela oposta à carta, sem cobrir a loja nem a carta
  const r = el.getBoundingClientRect();
  const bw = Math.round(Math.min(innerWidth / 2 - 20, Math.max(660, innerWidth * 0.42), 900, (innerHeight - 24) * 1.5));
  const bh = bw / 1.5;
  ins.style.setProperty('--bw', bw + 'px');
  ins.style.left = (r.left + r.width / 2 < innerWidth / 2 ? innerWidth - bw - 10 : 10) + 'px';
  ins.style.top = Math.max(12, Math.min(innerHeight - bh - 12, r.top + r.height / 2 - bh / 2)) + 'px';
  ins.innerHTML = html;
  ins.hidden = false;
  fitText(ins.querySelector('.bk-box'));
  ins.querySelectorAll('.bk-bar').forEach(fitLine);
}
function fitLine(bar) {
  let fs = parseFloat(getComputedStyle(bar).fontSize);
  while (bar.scrollWidth > bar.clientWidth + 1 && fs > 8) { fs -= 0.5; bar.style.fontSize = fs + 'px'; }
}
function hideInspector() { clearTimeout(UI.insT); UI.insEl = null; const ins = $('#inspect'); if (ins) ins.hidden = true; }
document.addEventListener('mouseover', e => {
  if (toque()) return;
  $('#tip').hidden = true;
  if (PD.st || Date.now() < (UI.insMute || 0)) return hideInspector(); // segurando, arrastando ou acabou de soltar: sem visor
  const el = e.target.closest('.card[data-card], .card[data-spell], .card[data-mago], .c-card[data-card], .vira-carta[data-card]');
  if (!el || !el.closest('#app, .combat-view, #modal')) return hideInspector();
  if (UI.insEl === el) return;
  clearTimeout(UI.insT);
  UI.insEl = el;
  UI.insT = setTimeout(() => { if (UI.insEl === el && !PD.st && document.body.contains(el)) showInspector(el); }, 320);
});

// ───────────────────────────── ficha da carta (toque): o que ela faz e o que dá para fazer com ela
function fichaBotoes(el) {
  const p = G.human, z = el.dataset.zone, uid = +el.dataset.uid;
  const bt = (act, txt, cls = '', extra = '') => `<button class="${cls}" data-act="${act}" data-uid="${uid || ''}" ${extra}>${txt}</button>`;
  if (el.classList.contains('c-card')) return bt('wish', p.wishlist.has(el.dataset.card) ? '★ Tirar dos desejos' : '★ Marcar como desejo', 'bom', `data-id="${el.dataset.card}"`);
  if (z === 'disc') return bt('discover', 'Escolher esta', 'bom', `data-card="${el.dataset.card}"`);
  if (UI.phase !== 'recruit') return '';
  if (el.dataset.mago) return bt('mago', `Contratar ${ICON.coin()}${MAGO_COST}`, p.gold >= MAGO_COST ? 'bom' : 'bom falta', `data-key="${el.dataset.key}"`);
  if (el.dataset.spell) {
    if (z === 'hand') return bt('cast', SPELL_BY_ID[el.dataset.spell].target ? 'Escolher o alvo' : 'Conjurar', 'bom') + bt('burn', `${ICON.burn()}Queimar`);
    const c = spellCost(p, el.dataset.spell);
    return bt('spellbuy', `Comprar ${etherIcons(c)}`, Object.entries(c).every(([r, n]) => p.ether[r] >= n) ? 'bom' : 'bom falta');
  }
  const c = CARD_BY_ID[el.dataset.card];
  if (z === 'shop') {
    const s = p.shop.find(k => k.uid === uid); if (!s) return '';
    const custo = minionCost(p, s.id);
    return bt('buy', `Comprar ${ICON.coin()}${custo}`, p.gold >= custo ? 'bom' : 'bom falta')
      + bt('freezecard', s.frozen === 'card' ? `${ICON.snow()}Descongelar` : `${ICON.snow()}Congelar ${CONFIG.freezeCardEther}${rIcon(c.realm)}`, s.frozen === 'card' || p.ether[c.realm] >= CONFIG.freezeCardEther ? '' : 'falta')
      + bt('burnshop', `${ICON.burn()}Queimar ${ICON.coin()}1`, p.gold >= 1 ? '' : 'falta');
  }
  const m = [...p.board, ...p.hand].find(k => k.uid === uid); if (!m) return '';
  return (z === 'hand' ? bt('play', 'Jogar na mesa', p.board.length < CONFIG.boardSize ? 'bom' : 'bom falta') : '')
    + bt('sell', `${ICON.sell()}Vender +${SELL_VALUE_BY_TIER[m.tier] + (m.golden ? 1 : 0)}`) + bt('burn', `${ICON.burn()}Queimar +${m.golden ? 3 : 1}${rIcon(m.realm)}`);
}
function ficha(el) {
  const d = cardInfo(el), f = $('#ficha');
  if (!d || !f) return;
  const vira = el.classList.contains('vira-carta');
  const extra = vira ? `<p><b>Vira da rodada.</b> O duelo acontece no reino de ${REALMS[G.vira.realm].name} e os feitiços desse reino custam 1 Éter a menos.</p>
    <p><b>Manilha: ${rankLabel(G.manilha)} ${TRIBES[G.manilha].name}.</b> Ganha +${CONFIG.manilhaBuff}/+${CONFIG.manilhaBuff} no combate e tem vaga garantida na loja.</p>` : '';
  f.innerHTML = `<div class="fundo"></div><div class="folha-carta" style="--realm:var(--${d.realm})"><i class="puxa"></i>
    <div class="fc-arte ${d.artCls}" ${d.art ? `style="background-image:${d.art}"` : ''}>${d.artCls === 'spell' ? ICON.sigil() : ''}<span class="fc-rk">${d.c3}</span></div>
    <div class="fc-dados"><h4>${vira ? '<small>Vira</small>' : ''}${d.name}</h4><span class="fc-l">${d.l2}</span>${vira ? '' : `<span class="fc-l">${d.l3}</span>`}
      ${d.c1 && !vira ? `<span class="fc-n"><b class="a">${SWORD}${d.c1.replace(/<[^>]+>/g, '')}</b><b class="h">${HEART}${d.c2.replace(/<[^>]+>/g, '')}</b></span>` : ''}</div>
    <div class="fc-texto">${extra || d.body}${!vira && d.l4 && el.dataset.card ? `<p class="bk-small">${d.l4}</p>` : ''}</div>
    <div class="fc-acoes">${vira ? '<button class="bom" data-act="marca" data-tab="comb">Ver no Grimório</button>' : fichaBotoes(el)}</div></div>`;
  f.hidden = false;
  document.querySelectorAll('.na-ficha').forEach(c => c.classList.remove('na-ficha')); el.classList.add('na-ficha');
  SFX.page();
}
function fechaFicha() { const f = $('#ficha'); if (!f || f.hidden) return; f.hidden = true; f.innerHTML = ''; document.querySelectorAll('.na-ficha').forEach(c => c.classList.remove('na-ficha')); }
{
  const f = $('#ficha');
  let y0 = null;
  f.addEventListener('click', e => { if (e.target.closest('button, .fundo')) setTimeout(fechaFicha); }); // depois da ação, que usa a carta na tela
  f.addEventListener('pointerdown', e => { if (e.target.closest('.folha-carta') && !e.target.closest('button')) y0 = e.clientY; });
  f.addEventListener('pointermove', e => { if (y0 !== null) f.lastElementChild.style.translate = `0 ${Math.max(0, e.clientY - y0)}px`; });
  const solta = e => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; if (dy > 60) fechaFicha(); else if (f.lastElementChild) f.lastElementChild.style.translate = ''; };
  f.addEventListener('pointerup', solta); f.addEventListener('pointercancel', solta);
}
// toque numa carta abre a ficha; arrastar continua comprando, jogando, vendendo e queimando
document.addEventListener('click', e => {
  if (!toque() || UI.targeting || PD.justDragged) return;
  const el = e.target.closest('.vira-carta, .card[data-card], .card[data-spell], .card[data-mago], .c-card[data-card]');
  if (!el || !el.closest('#app, .combat-view, #modal')) return;
  e.stopPropagation(); e.preventDefault();
  ficha(el);
}, true);

// celular deitado: a cena do computador inteira, reduzida para caber
{
  const vp = document.querySelector('meta[name=viewport]'), base = vp.content;
  const gira = matchMedia('(orientation: landscape)');
  const visor = () => { if (matchMedia('(hover: none)').matches && Math.min(screen.width, screen.height) < 540) vp.content = gira.matches ? 'width=1120' : base; };
  gira.addEventListener('change', () => { visor(); setTimeout(() => { if (UI.phase === 'recruit') render(); }, 250); });
  visor();
}

$('#modal').addEventListener('click', e => {
  if (e.target.id === 'modal' && !$('#modal').querySelector('[data-locked]')) { closeModal(); render(); }
});

Scene.init();
menu();

// atalhos de teste: ?teste=goblin ou #teste-goblin (o # funciona também no app/artefato)
const TESTE = new URLSearchParams(location.search).get('teste') || (location.hash.match(/^#teste-(\w+)$/) || [])[1];
if (TESTE === 'goblin') {
  beginGame('h-terra');
  const p = G.human;
  p.board = [makeMinion('terra-goblin'), makeMinion('fogo-bobo'), makeMinion('agua-goblin')];
  p.board[0].atk = 6; p.board[0].hp = 9; // reforçado para atacar mais de uma vez
  render();
  toast('Teste: Sneack na arena. Clique em LUTAR');
}

if (TESTE === 'evo') {
  beginGame('h-agua');
  const p = G.human;
  p.hand = [makeMinion('agua-bobo'), makeMinion('agua-bobo')];
  p.board = [makeMinion('fogo-bobo')];
  G.pool['agua-bobo'] -= 3;
  p.shop[0] = { uid: UID++, id: 'agua-bobo', frozen: false };
  p.ether = { fogo: 2, agua: 2, ar: 2, terra: 2 }; p.gold = 6;
  render();
  toast('Teste: compre o Bubble da loja para fazer a EVO');
}
