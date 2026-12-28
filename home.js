// the pages around the 3D model: condition, log, maintenance, account
const VIEWS = ['stanje', 'dnevnik', 'odrzavanje', 'prijava', '3d'], ROLE_FIX = r => r === 0 || r === 1;
let page = 'stanje', fT = null, sTab = 5, sure = false, svDel = null, svF = 0, svN = 40, find = '', openSy = new Set(), A3 = null;
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const NI = ['<path d="M3 13l2.5 6h13L21 13H3zM12 13V4l5.5 6H12"/>', '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>', '<path d="M4 6.5l1.5 1.5L8 5M4 12.5L5.500 14 8 11M4 18.500L5.500 20 8 17M11.500 6.500H20M11.500 12.500H20M11.500 18.500H20"/>', '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6"/>', '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>'];
const MK = { no: '<path d="M6 6l12 12M18 6L6 18"/>', chk: '<path d="M12 5v8M12 18v.1"/>', yes: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', nk: '<path d="M7 12h10"/>' };
const PLUS = icon('<path d="M12 5v14M5 12h14"/>'), INFO = icon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.600v.1"/>');
const mark3 = s => `<i class="m ${s}">${icon(MK[s])}</i>`, who = id => esc(svWho(id)), role = id => DB.M[id] ? ' · ' + su().roles[DB.M[id].role][0] : '';
function go(v, arg) { const h = '#' + v; if (v === 'odrzavanje' && arg) { fT = arg; const x = tById[arg]; if (!(sTab === 5 && CH.includes(x))) sTab = GR[x.g].a; } else fT = null; find = ''; sure = false; svDel = null; page = v; if ($('dlg').open) $('dlg').close(); route(1); if (location.hash !== h) try { location.hash = h; } catch (e) {} }
function route(keep) { if (!keep) { const v = location.hash.slice(1); page = VIEWS.includes(v) ? v : 'stanje'; } $('app').hidden = page !== '3d'; $('page').hidden = page === '3d'; document.body.classList.toggle('in3', page === '3d'); render(); if (page === '3d') load3(); else { $('page').scrollTop = 0; const e = fT && $('page').querySelector('.tk.on'); if (e) e.scrollIntoView({ block: 'center' }); } }
addEventListener('hashchange', () => { if (location.hash === '#' + page) return; fT = null; find = ''; if ($('svd').open) $('svd').close(); if ($('dlg').open) $('dlg').close(); route(); });
function setLang(n) { lg = n; store.set('lang', lg); render(); if (A3) A3.texts(); }
function refresh() { render(); if (A3) A3.box(); svSay = svErr = ''; }
// the 3D model and its libraries are fetched the first time that the page is opened
let wait3 = null;
function load3() {
  if (A3 || wait3) return wait3 || Promise.resolve(); $('l3').hidden = false; $('l3').textContent = su().load3;
  return wait3 = [...document.querySelectorAll('script[type="text/lazy"]')].reduce((p, e) => p.then(() => new Promise((ok, no) => { const s = document.createElement('script'); if (e.dataset.src) { s.src = e.dataset.src; s.onload = ok; s.onerror = no; document.head.append(s); } else { s.textContent = e.textContent; document.head.append(s); ok(); } e.dataset.on = 1; })), new Promise(ok => setTimeout(ok, 30))).then(() => { A3 = window.AZ3; $('l3').hidden = true; }).catch(() => { wait3 = null; $('l3').innerHTML = `<p>${su().fail3}</p><button class="pri" onclick="location.reload()">${su().retry}</button>`; });
}
const show3 = f => { if (page !== '3d') go('3d'); (load3() || Promise.resolve()).then(() => { if (A3) requestAnimationFrame(() => f(A3)); }); };

// ---------- pages
const svState = () => { const s = su(); return DB.st === 'none' ? `<p>${s.web} <a href="${SB.web}" target="_blank" rel="noopener">${SB.web.replace('https://', '')}</a></p>` : DB.st === 'load' ? `<p>${s.wait}</p>` : DB.st === 'err' ? `<p class="pz">${s[DB.msg]}</p><button class="pri" data-sv="retry">${s.retry}</button>` : DB.st === 'norole' ? `<p class="pz">${s.norole}</p><p class="su"><span>${esc(DB.me.name)}</span><button class="lnk" data-sv="out">${s.out}</button></p>` : DB.st === 'out' ? `<p>${s.need}</p><button class="pri" data-sv="in">${s.inn}</button>` : ''; };
const svMsg = () => svErr ? `<p class="er" role="alert">${su()[svErr]}</p>` : svSay ? `<p class="ok" role="status">${svSay}</p>` : '';
const del = (e, a) => ` <button class="lnk rd" data-sv="${a}" data-id="${e.id}">${svDel === e.id ? su().sure : su().del}</button>`, pic = e => e.ph ? `<a href="${esc(e.ph)}" target="_blank" rel="noopener"><img src="${esc(e.ph)}" alt="" loading="lazy"></a>` : '';
const comp = k => SYS[k] ? `<span class="cn">${esc(name(k))}</span>` : `<button class="lnk" data-sv="comp" data-k="${k}">${esc(name(k))}</button>`;
const svCard = (e, c) => { const s = su(); return `<article class="se"><p><b>${esc(s.ty[e.ty])}</b> · ${dfmt(e.d)}${e.h ? ` · ${esc(e.h)} ${s.h}` : ''}</p>${c ? comp(e.k) : ''}<p>${esc(e.x)}</p>${e.part ? `<p class="so">${s.part}: ${esc(e.part)}</p>` : ''}${pic(e)}<p class="so"><span>${who(e.by)}${role(e.by)}</span>${DB.can(e) ? del(e, 'del') : ''}</p></article>`; };
const svLog = e => { const s = su(); return `<article class="se row"><div><button class="lnk" data-sv="task" data-m="${e.m}">${esc(tById[e.m].t[lg])}</button><p class="so">${s.chk}, ${dfmt(e.d)} ${who(e.by)}</p></div>${DB.can(e) ? del(e, 'unlog') : ''}</article>`; };
const isCard = (e, c, sh) => { const s = su(), op = e.st < 3, f = ROLE_FIX(DB.me.role), can = DB.me.role === 0 || (op && e.by === DB.me.id && Date.now() - e.t0 < 864e5);
  return `<article class="se is">${sh ? '' : `<p class="tg"><b>${s.ki[e.ty]}</b><span>${s.sta[e.st]}</span>${e.bl && op ? `<strong>${s.bk}</strong>` : ''}</p><p class="wx">${esc(e.x)}</p>`}${c ? comp(e.k) : ''}${e.part ? `<p class="so">${s.part}: ${esc(e.part)}</p>` : ''}${e.n && op ? `<p>${esc(e.n)}</p>` : ''}${op ? '' : `<p class="ok">${s.slv} ${dfmt(e.d)} · ${who(e.db)}</p>${e.dn ? `<p>${esc(e.dn)}</p>` : ''}`}${pic(e)}<p class="so"><span>${who(e.by)}${role(e.by)} · ${dfmt(e.at)}${op && e.ud ? `<br>${s.upd}: ${who(e.ub)} · ${dfmt(e.ud)}` : ''}</span></p>${f || can ? `<p class="ac">${f && op ? `<button class="mk" data-sv="fixed" data-id="${e.id}">${s.ok2}</button><button class="lnk" data-sv="edit" data-id="${e.id}">${s.ed}</button>` : f ? `<button class="lnk" data-sv="reopen" data-id="${e.id}">${s.re}</button>` : ''}${can ? del(e, 'delis') : ''}</p>` : ''}</article>`; };
const card = (e, c) => e.iss ? isCard(e, c) : e.m ? svLog(e) : svCard(e, c), mix = (...A) => A.flat().sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0);
const old = () => DB.noLog ? `<p class="pz">${su().nolog}</p>` : '';

// the hull from above, bow to the right, with the numbers of the open issues; shown only when an issue has a known place
const HB = [[1.27, 2.36], [3, 2.47], [6, 2.52], [10, 2.5], [13, 2.44], [14.5, 2.32], [16, 2.12], [17.5, 1.8], [18.8, 1.45], [19.8, .95], [20.3, .1]];
const HULL = (() => { const f = s => HB.map(([x, b]) => [x * 40, s * b * 40]), C = P => P.slice(1).map((p, i) => { const a = P[i - 1] || P[i], b = P[i], d = P[i + 2] || p; return `C${[b[0] + (p[0] - a[0]) / 6, b[1] + (p[1] - a[1]) / 6, p[0] - (d[0] - b[0]) / 6, p[1] - (d[1] - b[1]) / 6, ...p].map(v => v.toFixed(1)).join(' ')}`; }).join(''), a = f(-1), b = f(1).reverse(); return `M${a[0].join(' ')}${C(a)}L${b[0].map(v => v.toFixed(1)).join(' ')}${C(b)}Z`; })();
function plan(I) {
  const P = []; I.forEach((e, n) => { const i = byId[e.k], p = i && i.p[0]; if (p) P.push({ x: Math.max(24, p[0] * 40), y: Math.max(-80, Math.min(80, p[2] * 40)), c: e.bl ? 'bk' : '', n: n + 1 }); }); if (!P.length) return '';
  for (let k = 0; k < 60; k++) P.forEach((a, i) => P.forEach((b, j) => { if (j <= i) return; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d >= 70) return; if (d < .5) { dx = 1; dy = i % 2 ? 1 : -1; d = 1.4; } const g = (70 - d) / 2 / d; a.x -= dx * g; a.y -= dy * g; b.x += dx * g; b.y += dy * g; [a, b].forEach(q => { q.x = Math.max(24, Math.min(780, q.x)); q.y = Math.max(-80, Math.min(80, q.y)); }); }));
  return `<svg class="pl" viewBox="-4 -114 824 228" aria-hidden="true"><path d="M8 -90H52V90H8Q2 90 2 84V-84Q2 -90 8 -90Z"/><path d="${HULL}"/>${P.map(q => `<circle class="${q.c}" cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="32"/><text x="${q.x.toFixed(1)}" y="${(q.y + 14).toFixed(1)}">${q.n}</text>`).join('')}</svg>`;
}
const row = (y, m, t, w, body, c = '') => `<details class="${c}" data-y="${y}"${openSy.has(y) ? ' open' : ''}><summary>${m}<b>${t}</b><span>${w}</span></summary>${body}</details>`;
function sysRow(id) {
  const s = su(), H = health(id), b = H.I.filter(e => e.bl).length, o = H.I.length - b, w = [b, o, H.L.length, !b && !o && !H.L.length && H.N.length].map((n, i) => n ? `${s.sN[i]} ${n}` : '').filter(Boolean).join(', ') || s.good;
  return row(id, mark3(H.s), SYS[id].t[lg], w, H.I.map(e => `<p>${mark3(e.bl ? 'no' : 'chk')}<span>${esc(e.x)}<small>${s.sta[e.st]}</small></span></p>`).join('') + H.T.map(t => { const d = done[t.id], l = H.L.includes(t); return `<button data-sv="task" data-m="${t.id}">${mark3(l ? 'chk' : d ? 'yes' : 'nk')}<span>${esc(t.t[lg])}<small>${d ? dfmt(d) : s.nd}</small></span></button>`; }).join('') + `<button class="add" data-sv="issue" data-k="${id}">${PLUS}${s.isN}</button>`);
}
function pStatus() {
  const s = su(), band = (c, h, x) => `<div class="hm"><h1>${s.nav[0]}</h1><section class="st ${c}"><div class="sw">${mark3(c === 'un' ? 'nk' : c)}<h2>${h}</h2></div>${x}</section>`;
  if (!DB.ok || DB.noLog) return band('un', DB.st === 'out' ? s.need : s.nk, DB.st === 'out' ? `<button class="pri" data-sv="in">${s.inn}</button>` : `<div class="col">${DB.ok ? old() : svState()}</div>`) + '</div>';
  const R = ready(), n = R.C.length, tile = (v, l, a, bad) => `<button ${a}${bad ? ' class="bad"' : ''}><b>${v}</b><span>${l}</span></button>`; R.I.sort((a, b) => b.bl - a.bl);
  let h = band(R.s, s[{ no: 'no', chk: 'rk', yes: 'yes' }[R.s]], `<div class="ct">${tile(R.B.length, s.rb, 'data-to="is"', R.B.length)}${tile(`${n}/${CH.length}`, s.rc, 'data-ck="1"', n < CH.length)}${tile(R.L.length, s.rl, R.L.length ? 'data-lt="1"' : 'data-to="sy"', R.L.length)}</div>`);
  h += `<div class="bd"><section id="is"><div class="hd"><h2>${s.is0}${R.I.length ? ` ${R.I.length}` : ''}</h2><button class="add" data-sv="issue">${PLUS}${s.ad}</button></div>${svMsg()}<div class="gl">${plan(R.I)}${R.I.map((e, n) => row('i' + e.id, `<i class="nr${e.bl ? ' bk' : ''}">${n + 1}</i>`, esc(e.x), `${e.bl ? `<strong>${s.bk}</strong>, ` : ''}${s.sta[e.st].toLowerCase()}`, isCard(e, 1, true), 'ir')).join('') || `<p class="mt">${s.isE}</p>`}</div></section>`;
  const Y = Object.keys(SYS), G = q => Y.filter(id => health(id).s === q), grp = (q, m, l) => { const g = G(q); return g.length > 1 ? row('g' + q, mark3(m), l, g.length, g.map(sysRow).join(''), 'gr') : g.map(sysRow).join(''); };
  h += `<section id="sy"><div class="hd"><h2>${s.sy}</h2></div><div class="gl">${[...G('no'), ...G('chk')].map(sysRow).join('')}${grp('nk', 'nk', s.nd)}${grp('yes', 'yes', s.good)}</div></section></div>`;
  return h + `<p class="ft"><span>${s.skp}</span><button class="lnk" data-sv="load">${s.rf} (${new Date(DB.at).toLocaleTimeString(['en-GB', 'hr-HR', 'cs-CZ'][lg], { hour: '2-digit', minute: '2-digit' })})</button></p></div>`;
}
function pLog() {
  const s = su(); if (!DB.ok) return `<div class="col one"><h1>${s.nav[1]}</h1>${svMsg()}${svState()}</div>`;
  return `<div class="col one"><h1>${s.nav[1]}</h1>${svMsg()}<input class="fd" id="fd" type="search" value="${esc(find)}" placeholder="${s.fj}" aria-label="${s.fj}" autocomplete="off"><div class="tb fl" role="group">${s.fl.map((x, n) => `<button data-sv="fl" data-n="${n}" aria-pressed="${n === svF}">${x}</button>`).join('')}</div>${svF === 1 ? '' : old()}<div class="two2"><button class="tin" data-sv="new">${PLUS}${s.ty[1]}</button>${DB.noLog ? '' : `<button class="tin" data-sv="issue">${PLUS}${s.iss1}</button>`}</div><div id="ls">${logList()}</div></div>`;
}
function logList() {
  const s = su(), A = [() => mix(DB.list(), DB.H, DB.I), () => DB.list(), () => DB.H, () => DB.I][svF](), W = norm(find.trim()).split(/\s+/).filter(Boolean);
  const txt = e => e.iss ? [name(e.k), s.ki[e.ty], s.sta[e.st], e.x, e.part, e.n, e.dn, dfmt(e.d), svWho(e.by)] : e.m ? [s.chk, ...tById[e.m].t, dfmt(e.d), svWho(e.by)] : [...byId[e.k].t, byId[e.k].l[lg], s.ty[e.ty], e.x, e.part, e.h, dfmt(e.d), svWho(e.by)];
  const L = W.length ? A.filter(e => { const x = norm(txt(e).join(' ')); return W.every(w => x.includes(w)); }) : A;
  return `<h2>${s.all} <small>${L.length}${W.length ? '/' + A.length : ''}</small></h2><div class="gl">` + (L.slice(0, svN).map(e => card(e, 1)).join('') || `<p class="mt">${A.length ? s.nj : svF === 2 ? s.none2 : svF === 3 ? s.isE : s.none}</p>`) + '</div>' + (L.length > svN ? `<button class="sec2" data-sv="more">${s.more} (${L.length - svN})</button>` : '');
}
function pTasks() {
  const u = t(), s = su(); return `<div class="col one"><h1>${u.mst}</h1>${svMsg()}${DB.st === 'err' ? svState() : ''}<input class="fd" id="fd" type="search" value="${esc(find)}" placeholder="${u.qs}" aria-label="${u.qs}" autocomplete="off"><div id="ls">${taskList()}</div></div>`;
}
function taskList() {
  const u = t(), s = su(), now = today(), q = norm(find.trim()), W = q.split(/\s+/).filter(Boolean); let h = '', L;
  if (W.length) L = TK.filter(x => { const y = norm(x.t.join(' ') + ' ' + x.d[lg] + ' ' + x.k.map(k => byId[k].t[lg]).join(' ')); return W.every(w => y.includes(w)); });
  else { L = sTab === 5 ? CH : TK.filter(x => GR[x.g].a === sTab); h = `<div class="tb" role="group">${[5, 0, 1, 2, 3].map(n => `<button data-st="${n}" aria-pressed="${n === sTab}">${n === 5 ? s.c5 : u['S' + n]}</button>`).join('')}</div>` + (sTab === 5 ? `<p class="so2">${s.c5i}</p><p class="pr"><b>${CH.filter(x => isOn(x)).length} ${s.of} ${CH.length}</b><progress max="${CH.length}" value="${CH.filter(x => isOn(x) && done[x.id] === now).length}"></progress></p>` : ''); }
  let g = -1; const flat = sTab === 5 && !W.length; if (flat) h += '<div class="gl">'; L.forEach(x => { if (x.g !== g && !flat) { h += `${g < 0 ? '' : '</div>'}<h2>${esc(GR[x.g].t[lg])}</h2><div class="gl">`; g = x.g; } const d = done[x.id], n = nextD(x), late = n && n <= now, on = isOn(x), in3 = x.k.some(k => byId[k].p.length), op = openSy.has('t' + x.id) || fT === x.id;
    h += `<div class="tk${fT === x.id ? ' on' : ''}"><button class="ck" data-dn="${x.id}" aria-pressed="${on}" aria-label="${esc(u.dal + ': ' + x.t[lg])}">${on ? '✓' : ''}</button><div class="tt"><b>${esc(x.t[lg])}</b><span>${esc(x.d[lg])}</span>${late ? `<small><em class="late">${u.due} ${dfmt(n)}</em></small>` : ''}</div><button class="inf" data-in="${x.id}" aria-expanded="${op}" aria-label="${esc(s.more1 + ': ' + x.t[lg])}">${INFO}</button>${op ? `<div class="ex"><small>${d ? `${u.dn} ${dfmt(d)}${doneBy(x.id)}<br>` : ''}${n && !late && GR[x.g].i !== '1d' ? `${u.nxd} ${dfmt(n)}<br>` : ''}${u.page} ${x.p}</small><p>${in3 ? `<button class="lnk" data-t3="${x.id}">${s.v3}</button>` : ''}${DB.ok && !DB.noLog ? `<button class="lnk" data-sv="issue" data-k="${x.k[0] || sysM[x.id][0] || 's9'}">${s.bad2}</button>` : ''}</p></div>` : ''}</div>`; }); if (L.length) h += '</div>';
  if (!L.length) h += `<p class="so2">${u.none}</p>`;
  if (!W.length) h += `<p class="so2">${u.src2} ${DB.ok ? s.smd + (DB.noLog ? '' : ' ' + s.keep) : u.sm}</p>` + (sTab !== 5 && L.some(x => done[x.id]) ? `<button class="lnk" data-clr="1">${sure ? u.sure : u.clr}</button>` : ''); return h;
}
function pAcc() {
  const s = su(); if (DB.st === 'out') return `<div class="col one slim"><h1>${s.w}</h1><div id="lf"></div></div>`; if (!DB.ok) return `<div class="col one slim"><h1>${s.w}</h1>${svState()}</div>`;
  const me = DB.me, r = s.roles[me.role]; return `<div class="col one slim"><h1>${s.acc}</h1>${svMsg()}<div class="gl"><div class="me"><i>${esc(me.name.slice(0, 1).toUpperCase())}</i><p><b>${esc(me.name)}</b><span>${r[0]}</span></p></div></div><p class="fn">${r[1]}</p><h2>${s.ppl}</h2><ul class="pp gl">${Object.values(DB.M).sort((a, b) => a.role - b.role).map(m => `<li><b>${esc(m.name)}</b><span>${s.roles[m.role][0]}</span></li>`).join('')}</ul><div class="gl gb"><button data-sv="pw">${s.np}</button><button class="rd" data-sv="out">${s.out}</button></div></div>`;
}
const PG = { stanje: pStatus, dnevnik: pLog, odrzavanje: pTasks, prijava: pAcc };
function render() {
  const s = su(), a = document.activeElement, key = a && $('page').contains(a) && a.id !== 'fd' ? Object.entries(a.dataset).map(([k, v]) => `[data-${k}="${v}"]`).join('') : '', inF = a && a.id === 'fd' ? [a.selectionStart] : null, y = $('page').scrollTop;
  document.documentElement.lang = ['en', 'hr', 'cs'][lg]; document.querySelectorAll('.lg [data-l]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === lg)); $('lg2').value = lg; $('ti').textContent = page === '3d' ? s.nav[4] : page === 'prijava' && (DB.ok || DB.st === 'norole') ? s.acc : s.nav[VIEWS.indexOf(page)];
  const N = DB.ok && !DB.noLog ? ready().I.length : 0; $('nv').innerHTML = VIEWS.map((v, n) => `<a href="#${v}"${v === page ? ' aria-current="page"' : ''}>${icon(NI[n])}<span>${n === 3 && (DB.ok || DB.st === 'norole') ? s.acc : s.nav[n]}</span>${!n && N ? `<b>${N}</b>` : ''}</a>`).join('');
  if (page === '3d') return; if (page === 'prijava' && DB.st === 'out' && $('lf')) { const f = $('lf').querySelector('form'); if (f && f.dataset.l === '' + lg) return; }
  $('page').innerHTML = PG[page](); $('page').scrollTop = y; if ($('lf')) auth($('lf')); if (key) { const e = $('page').querySelector(key); if (e) e.focus({ preventScroll: true }); } if (inF && $('fd')) { $('fd').focus(); $('fd').setSelectionRange(inF[0], inF[0]); }
}
$('page').addEventListener('toggle', e => { const y = e.target.dataset && e.target.dataset.y; if (y) e.target.open ? openSy.add(y) : openSy.delete(y); }, true);
$('page').oninput = e => { if (e.target.id === 'fd') { find = e.target.value; svN = 40; $('ls').innerHTML = page === 'dnevnik' ? logList() : taskList(); } };
$('page').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.closest('form')) return; const d = b.dataset;
  if (d.sv) svClick(d); else if (d.ck) { sTab = 5; go('odrzavanje'); } else if (d.lt) { const x = lateT()[0]; sTab = 0; go('odrzavanje', x.id); } else if (d.to) $(d.to).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  else if (d.t3) show3(a => a.task(tById[d.t3]));
  else if (d.in) { const y = 't' + d.in; if (fT === d.in) { fT = null; openSy.delete(y); } else openSy.has(y) ? openSy.delete(y) : openSy.add(y); render(); }
  else if (d.st) { sTab = +d.st; fT = null; sure = false; render(); }
  else if (d.dn) { sure = false; fT = null; if (DB.ok) DB.tick(d.dn); else { if (isOn(tById[d.dn])) delete done[d.dn]; else done[d.dn] = today(); saveDone(); } render(); svSay = svErr = ''; }
  else if (d.clr) { if (!sure) sure = true; else { TK.forEach(x => { if (GR[x.g].a === sTab) delete done[x.id]; }); saveDone(); sure = false; } render(); }
};
$('lg2').onchange = e => setLang(+e.target.value);
const bar = () => document.body.classList.toggle('sc', page !== '3d' && $('page').scrollTop > 36); $('page').addEventListener('scroll', bar, { passive: true });
// the tab always opens the complete yacht; a tap on the open tab goes back to the top or to the complete yacht
$('nv').onclick = e => { const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); const v = a.hash.slice(1); if (v === '3d') { if (page !== '3d') go('3d'); (load3() || Promise.resolve()).then(() => { if (A3) A3.home(); }); } else if (v === page) $('page').scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); else go(v); };
// the log of one component, inside its picture window
function svBox(i) { const s = su(), el = $('sv'); if (!/^k/.test(i.id)) { el.innerHTML = ''; return; } let h = `<h3>${s.log}</h3>`; if (!DB.ok) h += svState(); else { const L = [...DB.I.filter(e => e.k === i.id && e.st < 3), ...mix(DB.list(i.id), DB.I.filter(e => e.k === i.id && e.st === 3), DB.H.filter(e => tById[e.m].k.includes(i.id)).slice(0, 5))]; h += svMsg() + `<p class="ac"><button class="pri" data-sv="new" data-k="${i.id}">${s.add}</button>${DB.noLog ? '' : `<button class="sec2" data-sv="issue" data-k="${i.id}">${s.isN}</button>`}</p>` + (L.map(e => card(e)).join('') || `<p>${s.none}</p>`); } el.innerHTML = h; }

// ---------- forms
function auth(el, pw) {
  const s = su(); el.innerHTML = `<form class="sf" novalidate data-l="${lg}">${pw ? fHead(s.np, s.save) : ''}<div class="fb"><div class="gl">${pw ? '' : `<label>${s.mail}<input name="e" type="email" autocomplete="username" inputmode="email" autocapitalize="none" spellcheck="false"></label>`}<label>${pw ? s.np1 : s.pw}<input name="p" type="password" autocomplete="${pw ? 'new-password' : 'current-password'}"></label></div>${pw ? '' : `<p class="er" role="alert"></p><button class="pri">${s.inn}</button><p class="fn">${s.fg}</p>`}</div></form>`;
  const f = el.firstElementChild, er = f.querySelector('.er'), b = f.querySelector('button.pri');
  f.onsubmit = async e => { e.preventDefault(); if (b.disabled) return; const p = f.elements.p.value; er.textContent = ''; if (pw ? p.length < 10 : !p || !f.elements.e.value.trim()) { er.textContent = pw ? s.np2 : s.bad; return; } b.disabled = true; b.textContent = s.wait; let x; try { if (pw) { const { error } = await DB.sb.auth.updateUser({ password: p }); x = error && DB.why(error); } else x = await DB.login(f.elements.e.value.trim(), p); } catch (y) { x = DB.why(y); } if (x) { b.disabled = false; b.textContent = pw ? s.save : s.inn; er.textContent = s[x]; return; } if (pw) { $('svd').close(); svSay = s.npk; refresh(); } else if (DB.ok) go('stanje'); };
}
let svPhoto = null;
// search box for a component; with sys also the systems of the boat
function combo(f, k, sys, er) {
  const s = su(), used = new Set(DB.list().map(e => e.k)), K = [...(sys ? Object.values(SYS) : []), ...items.filter(i => /^k/.test(i.id)).sort((a, b) => used.has(b.id) - used.has(a.id) || a.t[lg].localeCompare(b.t[lg], ['en', 'hr', 'cs'][lg]))], of = id => SYS[id] || byId[id], C = { k: k || '' };
  const Q = $('svq'), B = $('svl'), n0 = $('svc'); let R = [], at = -1; if (k) { Q.value = of(k).t[lg]; n0.textContent = of(k).l[lg]; }
  const shut = () => { B.hidden = true; Q.setAttribute('aria-expanded', false); Q.removeAttribute('aria-activedescendant'); at = -1; n0.textContent = C.k ? of(C.k).l[lg] : ''; }, choose = i => { C.k = i.id; Q.value = i.t[lg]; shut(); er(''); };
  const mark = n => { at = n; [...B.children].forEach((b, m) => b.setAttribute('aria-selected', m === n)); if (n > -1 && B.children[n]) { B.children[n].scrollIntoView({ block: 'nearest' }); Q.setAttribute('aria-activedescendant', 'svo' + n); } };
  const list = () => { const w = C.k ? [] : norm(Q.value.trim()).split(/\s+/).filter(Boolean); R = K.filter(i => { const x = norm(i.t.join(' ') + ' ' + i.l.join(' ')); return w.every(y => x.includes(y)); }); if (w.length) { const T = x => w.every(y => norm(x.t[lg]).includes(y)); R.sort((a, b) => T(b) - T(a)); } B.innerHTML = R.map((i, n) => `<button type="button" role="option" tabindex="-1" id="svo${n}" data-o="${n}" aria-selected="false"><b>${esc(i.t[lg])}</b><small>${esc(i.l[lg])}</small></button>`).join(''); B.hidden = !R.length; B.scrollTop = 0; Q.setAttribute('aria-expanded', !!R.length); n0.textContent = R.length ? s.res(R.length) : s.nf; mark(w.length && R.length ? 0 : -1); };
  Q.oninput = () => { C.k = ''; list(); }; Q.onfocus = () => { if (C.k) Q.select(); }; Q.onclick = () => { if (B.hidden) list(); };
  Q.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (B.hidden) list(); else if (R.length) mark((at + (e.key === 'ArrowDown' ? 1 : -1) + R.length) % R.length); } else if (e.key === 'Enter' && !B.hidden) { e.preventDefault(); if (at > -1) choose(R[at]); } else if (e.key === 'Escape' && !B.hidden) { e.preventDefault(); e.stopPropagation(); shut(); } };
  B.onpointerdown = e => { if (e.pointerType === 'mouse') e.preventDefault(); }; B.onclick = e => { const b = e.target.closest('[data-o]'); if (b) choose(R[+b.dataset.o]); };
  f.addEventListener('focusin', e => { if (!e.target.closest('.cb') && !B.hidden) shut(); }); return C;
}
const fCombo = (l, p) => `<div class="cb"><label for="svq">${l}</label><input id="svq" type="text" role="combobox" aria-expanded="false" aria-controls="svl" aria-autocomplete="list" autocomplete="off" placeholder="${p}"><div id="svl" role="listbox" hidden></div><p class="so" id="svc" role="status"></p></div>`;
const fRadio = (l, n, L, v) => `<fieldset class="c${L.length}"><legend>${l}</legend>${L.map((x, i) => `<label><input type="radio" name="${n}" value="${i}"${i === v ? ' checked' : ''}><span>${x}</span></label>`).join('')}</fieldset>`;
const fHead = (h, b) => `<div class="sh"><button type="button" class="lnk" data-sv="close">${su().can}</button><h2 id="svh">${h}</h2><button class="pri">${b}</button></div><p class="er" role="alert"></p>`, fPhoto = () => `<label class="fi"><input type="file" accept="image/*"><span>${su().ph}</span></label><div id="svp"></div>`;
// opens a form; check returns [field, message] or nothing; send returns an error key or nothing
function form(title, body, btn, check, send) {
  const s = su(); svPhoto = null; $('svd').innerHTML = `<form class="sf" novalidate>${fHead(title, btn)}<div class="fb">${body}</div></form>`; const f = $('svd').firstElementChild, er = m => { f.querySelector('.er').textContent = m; }, P = f.querySelector('[type=file]');
  if (P) P.onchange = e => { const q = e.target.files[0]; if (!q) return; const im = new Image(), url = URL.createObjectURL(q); im.onload = () => { const z = Math.min(1, 1300 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * z; c.height = im.height * z; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.toBlob(o => { svPhoto = o; }, 'image/jpeg', .8); URL.revokeObjectURL(url); c.style.cssText = 'display:block;max-width:100%;max-height:220px;border-radius:8px'; $('svp').replaceChildren(c); f.querySelector('.fi span').textContent = s.ph2; er(''); }; im.onerror = () => { URL.revokeObjectURL(url); er(s.big); }; im.src = url; };
  f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('button.pri'); if (b.disabled) return; const d = Object.fromEntries(new FormData(f)), m = check && check(d); if (m) { er(m[1]); const x = m[0] === 'svq' ? $('svq') : f.elements[m[0]]; if (x) x.focus(); return; } er(''); b.disabled = true; b.textContent = s.wait; svSay = s.saved; const z = await send(d); if (z) { svSay = ''; b.disabled = false; b.textContent = btn; er(s[z]); return; } $('svd').close(); };
  $('svd').showModal(); return [f, er];
}
function fService(k) {
  const s = su(), now = today(); let C = null;
  const [f, er] = form(s.add, `${fCombo(s.comp, s.fc)}${fRadio(s.type, 'ty', s.ty, 1)}<div class="s2"><label>${s.date}<input type="date" name="d" value="${now}" max="${now}"></label><label>${s.hrs}<input name="h" inputmode="numeric" maxlength="7" placeholder="${s.hrs0}"></label></div><label>${s.txt}<textarea name="x" rows="3" maxlength="600"></textarea></label><label>${s.part}<input name="part" maxlength="80" placeholder="${s.part0}"></label>${fPhoto()}`, s.save,
    d => !C.k ? ['svq', s.pick + '.'] : !d.d || d.d > today() ? ['d', s.future] : !d.x.trim() ? ['x', s.miss] : null, d => DB.put('entries', { component: C.k, done_on: d.d, kind: +d.ty, hours: d.h.trim(), part: d.part.trim(), note: d.x.trim() }, svPhoto)); C = combo(f, k, false, er); if (k) f.elements.x.focus();
}
function fIssue(k, e) {
  const s = su(); let C = null;
  const [f, er] = form(e ? s.ed : s.isN, `${fRadio(s.type, 'ty', s.ki, e ? e.ty : 0)}${fCombo(s.tg, s.tg0)}<label>${s.wh}<textarea name="x" rows="2" maxlength="300">${e ? esc(e.x) : ''}</textarea></label><label class="cx"><input type="checkbox" name="bl"${e && e.bl ? ' checked' : ''}><span><b>${s.bl}</b><small>${s.blH}</small></span></label>${e ? fRadio(s.stq, 'st', s.sta.slice(0, 3), e.st) : ''}<label>${s.nt}<input name="n" maxlength="300" value="${e ? esc(e.n) : ''}" placeholder="${s.nt0}"></label><label>${s.part}<input name="part" maxlength="80" value="${e ? esc(e.part) : ''}" placeholder="${s.part0}"></label>${e ? '' : fPhoto()}`, s.save,
    d => !C.k ? ['svq', s.pick + '.'] : !d.x.trim() ? ['x', s.whM] : null, d => { const r = { target: C.k, kind: +d.ty, what: d.x.trim(), part: d.part.trim(), blocks: !!d.bl, note: d.n.trim() }; return e ? DB.fix(e.id, { ...r, state: +d.st }) : DB.put('issues', r, svPhoto); }); C = combo(f, e ? e.k : k, true, er); f.elements.x.focus();
}
const fSolved = e => { const s = su(), [f] = form(s.okT, `<p>${esc(e.x)}</p><label>${s.okN}<textarea name="x" rows="3" maxlength="300"></textarea></label>`, s.ok2, d => d.x.trim() ? null : ['x', s.miss], d => DB.fix(e.id, { state: 3, done_note: d.x.trim() })); f.elements.x.focus(); };
function svClick(d) {
  const a = d.sv, s = su(), e = DB.I.find(x => x.id === d.id), res = x => { if (x) { svSay = ''; svErr = x; refresh(); } }; if (!/^(del|unlog|delis)$/.test(a)) svDel = null;
  if (a === 'in') go('prijava'); else if (a === 'pw') { auth($('svd'), true); $('svd').showModal(); } else if (a === 'out') { openSy.clear(); DB.logout(); } else if (a === 'retry') { DB.st = 'load'; refresh(); DB.load(); } else if (a === 'load') DB.load(); else if (a === 'close') $('svd').close();
  else if (a === 'new') fService(d.k); else if (a === 'issue') fIssue(d.k); else if (a === 'edit') fIssue(0, e); else if (a === 'fixed') fSolved(e); else if (a === 'reopen') { svSay = s.saved; DB.fix(d.id, { state: 0 }).then(res); }
  else if (a === 'comp') show3(x => x.comp(byId[d.k])); else if (a === 'task') { if ($('dlg').open) $('dlg').close(); go('odrzavanje', d.m); }
  else if (a === 'fl') { svF = +d.n; svN = 40; render(); } else if (a === 'more') { svN += 40; render(); }
  else if (/^(del|unlog|delis)$/.test(a)) { if (svDel === d.id) { svDel = null; svSay = s.gone; (a === 'unlog' ? DB.unlog(d.id) : DB.remove(d.id, a === 'delis')).then(res); } else { svDel = d.id; refresh(); } }
}
$('sv').onclick = $('svd').onclick = e => { const b = e.target.closest('[data-sv]'); if (b) svClick(b.dataset); };
document.addEventListener('visibilitychange', () => { if (!document.hidden && DB.ok && Date.now() - DB.at > 6e4 && !$('svd').open) DB.load(); });
route(); if (DB.st === 'load') DB.load();
