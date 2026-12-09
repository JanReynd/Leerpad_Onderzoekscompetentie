/* OVUR-webapp engine: rendert een fase-app uit window.APP (data-*.js). */
{
const A = window.APP;
const KEY = 'ovur-' + A.id.toLowerCase() + '-v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { S = {}; }
S.ans = S.ans || {}; S.res = S.res || {}; S.vis = S.vis || {}; S.who = S.who || { naam: '', klas: '' };
const save = () => { try { S.p = progress().p; let b = 0, m = 0, ex = null; ORDER.forEach(e => { if (!SCORED[e.type]) return; m += maxOf(e); const r = S.res[e.id]; if (r) b += r.best; if (e.type === 'quiz') ex = r ? r.best + '/' + r.max : null; }); S.tot = { b, m, ex }; } catch (e) {} try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const arr = x => Array.isArray(x) ? x : [x];
const words = t => (String(t || '').trim().match(/\S+/g) || []).length;
const SCORED = { classify: 1, mc: 1, match: 1, gap: 1, order: 1, calc: 1, quiz: 1 };
const TYPENAME = { classify: 'Classificeren', mc: 'Meerkeuze', match: 'Matching', gap: 'Gap fill woordenschat', order: 'Rangschikken', calc: 'Rekenoefening', quiz: 'Exit ticket', open: 'Schrijfopdracht', rubric: 'Zelfevaluatie', plan: 'Planner' };

/* ---------- indexeren ---------- */
const EX = {}, ORDER = [];
A.sections.forEach(sec => {
  (sec.ex || []).forEach((e, i) => { e.id = sec.id + '-' + (i + 1); e.sec = sec; e.n = i + 1; EX[e.id] = e; ORDER.push(e); });
  if (sec.quiz) { const e = sec.quiz; e.type = 'quiz'; e.id = sec.id + '-Q'; e.sec = sec; e.n = 1; EX[e.id] = e; ORDER.push(e); }
});
function seeded(id, n) { // deterministische shuffle
  let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (n > 1 && a.every((v, i) => v === i)) a.reverse();
  return a;
}
function gaps(e) { if (!e._g) { e._g = []; String(e.text).replace(/\{([^}]+)\}/g, (m, w) => { e._g.push(w.split('|')); return m; }); } return e._g; }
function bank(e) { return [...new Set(gaps(e).map(g => g[0]).concat(e.extra || []))].sort((a, b) => a.localeCompare(b, 'nl')); }
function rights(e) { return [...new Set(e.pairs.map(p => p[1]).concat(e.extra || []))].sort((a, b) => a.localeCompare(b, 'nl')); }
function getAns(e) {
  if (S.ans[e.id] === undefined) {
    if (e.type === 'order') S.ans[e.id] = seeded(e.id, e.items.length);
    else if (e.type === 'open') S.ans[e.id] = { t: '', c: [] };
    else S.ans[e.id] = [];
  }
  return S.ans[e.id];
}
function maxOf(e) {
  switch (e.type) {
    case 'classify': return e.rows.length * (e.groups ? e.groups.length : 1);
    case 'mc': return 1;
    case 'match': return e.pairs.length;
    case 'gap': return gaps(e).length;
    case 'order': return e.items.length;
    case 'calc': return e.fields.length;
    case 'quiz': return e.qs.length;
  } return 0;
}
function grade(e) {
  const a = getAns(e), it = [];
  if (e.type === 'classify') e.rows.forEach((r, ri) => {
    const sel = a[ri] || [];
    if (e.groups) e.groups.forEach((g, gi) => { const ch = sel.find(c => g.includes(c)); it.push(ch !== undefined && arr(r.a[gi]).includes(ch)); });
    else if (e.multi) { const req = arr(r.a), opt = r.opt || []; it.push(sel.length > 0 && req.every(c => sel.includes(c)) && sel.every(c => req.includes(c) || opt.includes(c))); }
    else it.push(sel.length === 1 && arr(r.a).includes(sel[0]));
  });
  else if (e.type === 'mc') { const sel = a; const req = arr(e.a); it.push(e.multi ? (sel.length === req.length && req.every(c => sel.includes(c))) : (sel.length === 1 && req.includes(sel[0]))); }
  else if (e.type === 'match') e.pairs.forEach((p, i) => it.push(a[i] === p[1]));
  else if (e.type === 'gap') gaps(e).forEach((g, i) => it.push(g.includes(a[i])));
  else if (e.type === 'order') a.forEach((v, i) => it.push(v === i));
  else if (e.type === 'calc') e.fields.forEach((f, i) => { const v = parseFloat(String(a[i] || '').replace(',', '.')); it.push(!isNaN(v) && Math.abs(v - f.a) <= (f.tol || 0.01)); });
  else if (e.type === 'quiz') e.qs.forEach((q, i) => it.push((a[i] !== undefined && a[i] !== null) && arr(q.a).includes(a[i])));
  return { items: it, score: it.filter(Boolean).length };
}
function isDone(e) {
  if (SCORED[e.type]) return !!S.res[e.id];
  const a = getAns(e);
  if (e.type === 'open') return e.min ? words(a.t) >= e.min : words(a.t) > 0;
  if (e.type === 'rubric') return e.rows.every((r, i) => a[i] !== undefined && a[i] !== null);
  if (e.type === 'plan') return e.rows.filter((r, i) => a[i] && a[i].d).length >= (e.need || 3);
  return false;
}
function progress() { const d = ORDER.filter(isDone).length; return { d, t: ORDER.length, p: Math.round(100 * d / ORDER.length) }; }
function secState(sec) { const list = ORDER.filter(e => e.sec === sec); if (!list.length) return { d: 0, t: 0 }; return { d: list.filter(isDone).length, t: list.length }; }

/* ---------- rendering van oefeningen ---------- */
function mark(e, i) { const r = S.res[e.id]; if (!r || !r.fresh) return ''; return r.items[i] ? ' is-ok' : ' is-bad'; }
function fbt(e, i, fb) { const r = S.res[e.id]; if (!r || !r.fresh || !fb) return ''; return `<div class="fbt">${fb}</div>`; }
function rClassify(e) {
  const a = getAns(e); const groups = e.groups || [e.cols.map((c, i) => i)]; const long = e.cols.length > 4 || e.stack;
  return e.rows.map((r, ri) => {
    const sel = a[ri] || []; const ok = mark(e, ri);
    const g = groups.map(gr => gr.map(ci => `<button class="pill${sel.includes(ci) ? ' sel' : ''}" data-act="cl" data-ex="${e.id}" data-r="${ri}" data-c="${ci}" aria-pressed="${sel.includes(ci)}">${e.cols[ci]}</button>`).join('')).join('<span class="gsep" aria-hidden="true"></span>');
    const okRow = e.groups ? (S.res[e.id] && S.res[e.id].fresh ? (S.res[e.id].items.slice(ri * groups.length, ri * groups.length + groups.length).every(Boolean) ? ' is-ok' : ' is-bad') : '') : ok;
    return `<div class="crow${long ? ' stackrow' : ''}${okRow}"><div class="ctext">${r.t}</div><div class="copts">${g}</div>${fbt(e, ri, okRow.includes('bad') ? r.fb : '')}</div>`;
  }).join('');
}
function rOpts(id, opts, sel, multi, qi) {
  return opts.map((o, oi) => `<button class="opt${multi ? ' multi' : ''}${sel ? ' sel' : ''}" data-act="${qi === undefined ? 'mc' : 'qz'}" data-ex="${id}" data-o="${oi}"${qi === undefined ? '' : ` data-q="${qi}"`} aria-pressed="${!!sel}">${o}</button>`);
}
function rMc(e) {
  const a = getAns(e); const ok = mark(e, 0);
  return `<div class="${ok ? 'crow stackrow' + ok : ''}">${e.opts.map((o, oi) => rOpts(e.id, [o], a.includes(oi), e.multi)[0].replace(`data-o="0"`, `data-o="${oi}"`)).join('')}${fbt(e, 0, ok.includes('bad') ? e.fb : (ok ? e.good || '' : ''))}</div>`;
}
function rMatch(e) {
  const a = getAns(e), R = rights(e);
  return e.pairs.map((p, i) => `<div class="mrow${mark(e, i)}"><div>${p[0]}</div><select data-act="mt" data-ex="${e.id}" data-i="${i}" aria-label="Kies de juiste koppeling"><option value="">Kies…</option>${R.map(r => `<option${a[i] === r ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select>${fbt(e, i, mark(e, i).includes('bad') ? p[2] : '')}</div>`).join('');
}
function rGap(e) {
  const a = getAns(e), B = bank(e); let i = -1;
  const txt = String(e.text).replace(/\{([^}]+)\}/g, () => { i++; const m = mark(e, i); const st = m ? (m.includes('ok') ? 'border-color:var(--ok);background:var(--okbg)' : 'border-color:var(--bad);background:var(--badbg)') : '';
    return `<span class="gap"><select data-act="gp" data-ex="${e.id}" data-i="${i}" style="${st}" aria-label="Gat ${i + 1}"><option value="">(${i + 1}) …</option>${B.map(w => `<option${a[i] === w ? ' selected' : ''}>${esc(w)}</option>`).join('')}</select></span>`; });
  return `<div class="bank" aria-label="Woordbank">${B.map(w => `<span>${esc(w)}</span>`).join('')}</div><div class="gtext">${txt}</div>`;
}
function rOrder(e) {
  const a = getAns(e);
  return `<ol class="olist">${a.map((v, i) => `<li class="${mark(e, i).trim()}"><span class="pos">${i + 1}</span><span>${e.items[v]}</span><span class="arw"><button data-act="up" data-ex="${e.id}" data-i="${i}" aria-label="Omhoog"${i === 0 ? ' disabled' : ''}>↑</button><button data-act="dn" data-ex="${e.id}" data-i="${i}" aria-label="Omlaag"${i === a.length - 1 ? ' disabled' : ''}>↓</button></span></li>`).join('')}</ol>`;
}
function rCalc(e) {
  const a = getAns(e);
  return `<div class="fields">${e.fields.map((f, i) => `<label class="crow${mark(e, i)}" style="margin:0"><span>${f.l}</span><input type="text" inputmode="decimal" data-act="cc" data-ex="${e.id}" data-i="${i}" value="${esc(a[i] || '')}"></label>`).join('')}</div>`;
}
function rOpen(e) {
  const a = getAns(e); const w = words(a.t);
  const okc = e.min ? (w >= e.min && (!e.max || w <= e.max)) : w > 0;
  return `${e.guide ? `<ul class="hint" style="margin:0 0 12px">${e.guide.map(g => `<li>${g}</li>`).join('')}</ul>` : ''}
  <textarea data-act="op" data-ex="${e.id}" aria-label="Jouw tekst" placeholder="${esc(e.ph || 'Schrijf hier je tekst…')}">${esc(a.t)}</textarea>
  <div class="wc${okc ? ' okc' : ''}" data-wc="${e.id}">Woorden: ${w}${e.min ? ` (doel: ${e.min}–${e.max})` : ''}</div>
  ${e.checks ? `<div style="margin-top:12px"><b>Checklist</b>${e.checks.map((c, i) => `<label class="chk"><input type="checkbox" data-act="ck" data-ex="${e.id}" data-i="${i}"${a.c && a.c[i] ? ' checked' : ''}> <span>${c}</span></label>`).join('')}</div>` : ''}`;
}
function rRubric(e) {
  const a = getAns(e);
  return `<div class="rub">${e.rows.map((r, ri) => `<div class="rubr"><b>${r.t}</b><div class="rubo${e.cols.length === 5 ? ' c5' : e.cols.length === 2 ? ' c2' : ''}">${r.d.map((d, di) => `<button class="${a[ri] === di ? 'sel' : ''}" data-act="rb" data-ex="${e.id}" data-r="${ri}" data-c="${di}" aria-pressed="${a[ri] === di}"><span>${e.cols[di]}</span>${d}</button>`).join('')}</div></div>`).join('')}</div>`;
}
function rPlan(e) {
  const a = getAns(e);
  return `<div class="plan">${e.rows.map((r, i) => { const v = a[i] || {}; return `<div class="planr"><span>${r}</span><input type="date" data-act="pd" data-ex="${e.id}" data-i="${i}" value="${esc(v.d || '')}" aria-label="Datum ${esc(r)}"><input type="text" data-act="pn" data-ex="${e.id}" data-i="${i}" value="${esc(v.n || '')}" placeholder="Wie / wat precies?" aria-label="Notitie"></div>`; }).join('')}</div>`;
}
function rQuiz(e) {
  const a = getAns(e);
  return e.qs.map((q, qi) => { const m = mark(e, qi);
    return `<div class="crow stackrow${m}" style="margin-bottom:14px"><div><b>${qi + 1}.</b> ${q.q}</div><div>${q.opts.map((o, oi) => rOpts(e.id, [o], a[qi] === oi, false, qi)[0].replace('data-o="0"', `data-o="${oi}"`)).join('')}</div>${m.includes('bad') && q.fb ? `<div class="fbt">${q.fb}</div>` : ''}</div>`; }).join('');
}
const R = { classify: rClassify, mc: rMc, match: rMatch, gap: rGap, order: rOrder, calc: rCalc, open: rOpen, rubric: rRubric, plan: rPlan, quiz: rQuiz };
function resLine(e) {
  const r = S.res[e.id]; if (!SCORED[e.type]) return '';
  if (!r) return '';
  const pct = r.score / r.max; const cls = pct >= .8 ? 'good' : pct < .5 ? 'low' : '';
  return `<span class="res ${cls}">Score ${r.score}/${r.max} · beste ${r.best}/${r.max} · poging ${r.tries}</span>`;
}
function exHtml(e, label) {
  const body = R[e.type](e);
  const acts = SCORED[e.type] ? `<div class="acts"><button class="btn" data-act="check" data-ex="${e.id}">Controleer</button>${S.res[e.id] ? `<button class="btn sec" data-act="reset" data-ex="${e.id}">Opnieuw proberen</button>` : ''}${resLine(e)}</div>` : '';
  const extraFb = (S.res[e.id] && S.res[e.id].fresh && e.after && (S.res[e.id].score === S.res[e.id].max || S.res[e.id].tries >= 2)) ? `<div class="note exfb">${e.after}</div>` : '';
  return `<section class="ex" id="ex-${e.id}"><div class="exh"><span class="num">${label || 'Oefening ' + e.n}</span><span class="tp">${TYPENAME[e.type]}${e.multi ? ' · meerdere antwoorden mogelijk' : ''}${e.src ? ' · ' + e.src : ''}</span></div>
  ${e.q ? `<p class="q">${e.q}</p>` : ''}${e.ctx ? `<div class="ctx">${e.ctx}</div>` : ''}<div class="body">${body}</div>${acts}${extraFb}</section>`;
}

/* ---------- iconen & links ---------- */
const ICON = {
  video: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="7" width="36" height="26" rx="7" fill="var(--acc)"/><path d="M17 14l9 6-9 6z" fill="var(--card)"/></svg>',
  web: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="var(--acc)" stroke-width="2.5"/><path d="M3 20h34M20 3c-6 5-6 29 0 34M20 3c6 5 6 29 0 34" fill="none" stroke="var(--acc)" stroke-width="2"/></svg>',
  db: '<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="9" rx="14" ry="5" fill="none" stroke="var(--acc)" stroke-width="2.5"/><path d="M6 9v22c0 3 6 5 14 5s14-2 14-5V9M6 20c0 3 6 5 14 5s14-2 14-5" fill="none" stroke="var(--acc)" stroke-width="2.5"/></svg>'
};
function linksHtml(L) {
  if (!L || !L.length) return '';
  return `<div class="links">${L.map(l => { const kind = l.k || (/youtube\.com|youtu\.be/.test(l.u) ? 'video' : 'web'); const host = (l.u.match(/https?:\/\/(?:www\.)?([^/]+)/) || [, ''])[1];
    return `<a class="lk" href="${esc(l.u)}" target="_blank" rel="noopener">${ICON[kind]}<span><b>${l.t}</b><small>${kind === 'video' ? 'Video · ' : ''}${esc(host)}</small>${l.d ? `<em>${l.d}</em>` : ''}</span></a>`; }).join('')}</div>`;
}

/* ---------- views ---------- */
const $ = s => document.querySelector(s);
const main = () => $('#main');
function sideHtml(cur) {
  let html = `<a href="#start" class="${cur === 'start' ? 'on' : ''}"><span class="code">${A.id}</span><span>Start</span></a>`; let lastG = null;
  A.sections.forEach(sec => {
    if (sec.group && sec.group !== lastG) { html += `<h4>${sec.group}</h4>`; lastG = sec.group; }
    const st = secState(sec); const done = st.t && st.d === st.t;
    html += `<a href="#${sec.id.toLowerCase()}" class="${cur === sec.id.toLowerCase() ? 'on' : ''}"><span class="code">${sec.code || sec.id}</span><span>${sec.short || sec.title}</span><span class="st${done ? ' done' : ''}">${st.t ? (done ? '✓' : st.d + '/' + st.t) : ''}</span></a>`;
  });
  html += `<h4>Afronden</h4><a href="#scores" class="${cur === 'scores' ? 'on' : ''}"><span class="code">Σ</span><span>Scorelijst en PDF</span></a>`;
  return html;
}
function topUpdate() { const p = progress(); $('#pbar').style.width = p.p + '%'; $('#ptxt').textContent = `Voortgang ${p.p}% · ${p.d} van ${p.t} opdrachten`; }
function viewStart() {
  return `<div class="card hero"><div class="kicker">Fase ${A.id} · ${A.name}</div><h1>${A.title}</h1><p style="max-width:70ch">${A.intro}</p>
  <h3 style="margin-top:18px">Dit kun je na deze fase</h3><ul class="goals">${A.goals.map(g => `<li>${g}</li>`).join('')}</ul>
  <h3 style="margin-top:22px">Wie ben je?</h3><p class="hint" style="margin:0">Je naam en klas komen bovenaan je PDF-rapport.</p>
  <div class="who"><label>Naam<input type="text" id="naam" data-act="who" data-k="naam" value="${esc(S.who.naam)}" autocomplete="name"></label><label>Klas<input type="text" id="klas" data-act="who" data-k="klas" value="${esc(S.who.klas)}"></label></div>
  <div class="acts"><a class="btn big" href="#${A.sections[0].id.toLowerCase()}" style="text-decoration:none">Start met ${A.sections[0].code || A.sections[0].id}</a></div></div>
  <div class="card"><h3>Zo werk je</h3><ol class="steps">
  <li><span><b>Lees de theorie</b> van elk onderdeel. De gemarkeerde woorden zijn kernbegrippen.</span></li>
  <li><span><b>Verdiep je</b> via de weblinks en video's. Bij elke link staat wat je er moet zoeken.</span></li>
  <li><span><b>Maak de oefeningen</b> en klik op Controleer. Je mag onbeperkt opnieuw proberen; je beste score telt.</span></li>
  <li><span><b>Sluit af met het exit ticket</b> (10 vragen, 8/10 = kern begrepen) en de zelfevaluatie.</span></li>
  <li><span><b>Exporteer je werk als PDF</b> via Scorelijst en PDF, en dien het in. Je werk wordt bewaard in deze browser.</span></li></ol></div>`;
}
function viewSection(sec) {
  S.vis[sec.id] = 1; save();
  const i = A.sections.indexOf(sec); const prev = A.sections[i - 1], next = A.sections[i + 1];
  let html = `<div class="card"><div class="kicker">${sec.code || sec.id}${sec.group ? ' · ' + sec.group : ''}</div><h2>${sec.title}</h2><div class="theory">${sec.theory || ''}</div></div>`;
  if (sec.links && sec.links.length) html += `<div class="card"><h3>Verdiep je</h3><p class="hint" style="margin:0 0 12px">Open de links (ze openen in een nieuw venster) en zoek de kenmerken en tips op die bij de opdracht staan.</p>${linksHtml(sec.links)}</div>`;
  if (sec.overview) html += overviewHtml();
  if (sec.quiz) html += quizHtml(sec);
  if (sec.ex && sec.ex.length) html += `<div class="card"><h3>${sec.exTitle || 'Oefeningen'}</h3>${sec.ex.map(e => exHtml(e)).join('')}</div>`;
  html += `<div class="pager">${prev ? `<a class="btn sec" style="text-decoration:none" href="#${prev.id.toLowerCase()}">← ${prev.code || prev.id} ${prev.short || prev.title}</a>` : '<span></span>'}${next ? `<a class="btn" style="text-decoration:none" href="#${next.id.toLowerCase()}">${next.code || next.id} ${next.short || next.title} →</a>` : `<a class="btn" style="text-decoration:none" href="#scores">Scorelijst en PDF →</a>`}</div>`;
  return html;
}
function overviewHtml() {
  const ph = [['O', 'Oriënteren'], ['V', 'Voorbereiden'], ['U', 'Uitvoeren'], ['R', 'Reflecteren']];
  const rows = ph.map(([L, n]) => { let d = {}; try { d = JSON.parse(localStorage.getItem('ovur-' + L.toLowerCase() + '-v1') || '{}') || {}; } catch (e) {}
    const t = d.tot || {}; return `<tr><td><b>${L}</b> ${n}</td><td class="n">${typeof d.p === 'number' ? d.p + '%' : '–'}</td><td class="n">${t.m ? t.b + '/' + t.m : '–'}</td><td class="n">${t.ex || '–'}</td></tr>`; }).join('');
  return `<div class="card"><h3>Jouw traject in cijfers</h3><p class="hint">Gebruik dit overzicht als vertrekpunt voor je reflectie. Het toont wat je op dit toestel in elke fase deed.</p><div class="scroll"><table class="sc stack"><thead><tr><th>Fase</th><th class="n">Voortgang</th><th class="n">Beste scores</th><th class="n">Exit ticket</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
function quizHtml(sec) {
  const e = sec.quiz; const before = A.sections.slice(0, A.sections.indexOf(sec)).filter(s => !s.quiz);
  const missing = before.filter(s => !S.vis[s.id]);
  if (missing.length) return `<div class="card"><div class="lock"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="18" width="24" height="18" rx="4" fill="var(--acc)"/><path d="M13 18v-5a7 7 0 0114 0v5" fill="none" stroke="var(--acc)" stroke-width="3"/></svg><div><h3>Het exit ticket is nog vergrendeld</h3><p>Bekijk eerst alle onderdelen van deze fase. Nog niet geopend: ${missing.map(s => `<a href="#${s.id.toLowerCase()}">${s.code || s.id} ${s.short || s.title}</a>`).join(', ')}.</p></div></div></div>`;
  const r = S.res[e.id]; let adv = '';
  if (r && r.fresh) {
    if (r.score >= e.pass) adv = `<div class="note exfb"><b>Kern begrepen!</b> Je behaalde ${r.score}/${r.max}. Ga verder naar de zelfevaluatie.</div>`;
    else { const secs = [...new Set(e.qs.filter((q, i) => !r.items[i]).map(q => q.sec).filter(Boolean))];
      adv = `<div class="note exfb"><b>Nog niet helemaal.</b> Je behaalde ${r.score}/${r.max}; ${e.pass}/${r.max} is nodig. Herhaal deze onderdelen en probeer opnieuw: ${secs.map(s => `<a href="#${s.toLowerCase()}">${s}</a>`).join(', ') || 'bekijk je foute antwoorden'}.</div>`; }
  }
  return `<div class="card"><h3>Exit ticket</h3><p class="hint">${e.qs.length} vragen over de kern van deze fase. Vanaf ${e.pass}/${e.qs.length} heb je de kern begrepen. Je mag opnieuw proberen; je beste score telt.</p>${exHtml(e, 'Exit ticket')}${adv}</div>`;
}
function scoreRows() {
  const rows = []; A.sections.forEach(sec => { ORDER.filter(e => e.sec === sec && SCORED[e.type]).forEach(e => rows.push({ sec, e, r: S.res[e.id] })); }); return rows;
}
function viewScores() {
  const rows = scoreRows(); let tot = 0, best = 0, mx = 0;
  const body = rows.map(({ sec, e, r }) => { mx += maxOf(e); if (r) { tot += r.score; best += r.best; }
    return `<tr><td>${sec.code || sec.id}</td><td><a href="#${sec.id.toLowerCase()}">${e.type === 'quiz' ? 'Exit ticket' : 'Oefening ' + e.n}</a> <span class="hint">${TYPENAME[e.type]}</span></td><td class="n">${r ? r.score + '/' + r.max : '–'}</td><td class="n">${r ? r.best + '/' + r.max : '–'}</td><td class="n">${r ? r.tries : 0}</td></tr>`; }).join('');
  const p = progress(); const open = ORDER.filter(e => !SCORED[e.type]);
  return `<div class="card"><div class="kicker">Afronden</div><h2>Scorelijst</h2><p>Voortgang: <b>${p.p}%</b> (${p.d} van ${p.t} opdrachten). Totaal beste scores: <b>${best}/${mx}</b>${mx ? ` (${Math.round(100 * best / mx)}%)` : ''}.</p>
  <div class="scroll"><table class="sc stack"><thead><tr><th>Onderdeel</th><th>Oefening</th><th class="n">Laatste</th><th class="n">Beste</th><th class="n">Pogingen</th></tr></thead><tbody>${body}<tr class="sum"><td>Totaal</td><td></td><td class="n">${tot}/${mx}</td><td class="n">${best}/${mx}</td><td></td></tr></tbody></table></div>
  <h3 style="margin-top:20px">Schrijfopdrachten en zelfevaluatie</h3><ul>${open.map(e => `<li><a href="#${e.sec.id.toLowerCase()}">${e.sec.code || e.sec.id} · ${TYPENAME[e.type]}</a>: ${isDone(e) ? '<b style="color:var(--ok)">ingevuld</b>' : 'nog niet (volledig) ingevuld'}</li>`).join('')}</ul></div>
  <div class="card"><h2>Exporteer je werk als PDF</h2><p>Je PDF bevat je naam, klas, de scorelijst, al je antwoorden (met juist of fout), je teksten en je zelfevaluatie.</p>
  <div class="who"><label>Naam<input type="text" data-act="who" data-k="naam" value="${esc(S.who.naam)}"></label><label>Klas<input type="text" data-act="who" data-k="klas" value="${esc(S.who.klas)}"></label></div>
  <div class="acts"><button class="btn big" data-act="pdf">Download PDF</button></div><div class="msg" id="pdfmsg" role="status"></div></div>
  <div class="card"><h3>Opnieuw beginnen</h3><p class="hint">Wist al je antwoorden en scores van fase ${A.id} in deze browser.</p><div class="acts"><button class="btn sec" data-act="wipe">Alles wissen</button><span id="wipemsg"></span></div></div>`;
}
let current = 'start';
function route() {
  const h = (location.hash || '#start').slice(1).toLowerCase();
  const sec = A.sections.find(s => s.id.toLowerCase() === h);
  current = sec ? h : (h === 'scores' ? 'scores' : 'start');
  main().innerHTML = sec ? viewSection(sec) : (current === 'scores' ? viewScores() : viewStart());
  $('#side').innerHTML = sideHtml(current); topUpdate();
  window.scrollTo(0, 0);
}
function rerenderEx(id) {
  const e = EX[id]; const el = document.getElementById('ex-' + id); if (!el) return;
  if (e.type === 'quiz') { const sec = e.sec; const card = el.closest('.card'); const tmp = document.createElement('div'); tmp.innerHTML = quizHtml(sec); card.replaceWith(tmp.firstElementChild); }
  else { const tmp = document.createElement('div'); tmp.innerHTML = exHtml(e, e.type === 'quiz' ? 'Exit ticket' : undefined); el.replaceWith(tmp.firstElementChild); }
  $('#side').innerHTML = sideHtml(current); topUpdate();
}
function touched(id) { const r = S.res[id]; if (r && r.fresh) { r.fresh = false; } save(); }

/* ---------- events ---------- */
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]'); if (!b || b.tagName === 'SELECT' || b.tagName === 'INPUT' || b.tagName === 'TEXTAREA') return;
  const act = b.dataset.act, id = b.dataset.ex, e = EX[id];
  if (act === 'cl') { const a = getAns(e), r = +b.dataset.r, c = +b.dataset.c; let sel = a[r] || [];
    if (e.groups) { const g = e.groups.find(g => g.includes(c)); sel = sel.filter(x => !g.includes(x)); if (!(a[r] || []).includes(c)) sel.push(c); }
    else if (e.multi) sel = sel.includes(c) ? sel.filter(x => x !== c) : sel.concat(c); else sel = sel.includes(c) ? [] : [c];
    a[r] = sel; touched(id); rerenderEx(id); }
  else if (act === 'mc') { const a = getAns(e), o = +b.dataset.o; S.ans[id] = e.multi ? (a.includes(o) ? a.filter(x => x !== o) : a.concat(o)) : [o]; touched(id); rerenderEx(id); }
  else if (act === 'qz') { const a = getAns(e); a[+b.dataset.q] = +b.dataset.o; touched(id); rerenderEx(id); }
  else if (act === 'up' || act === 'dn') { const a = getAns(e), i = +b.dataset.i, j = act === 'up' ? i - 1 : i + 1; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; touched(id); rerenderEx(id);
    const nb = document.querySelector(`#ex-${id} [data-act="${act}"][data-i="${j}"]`); if (nb && !nb.disabled) nb.focus(); }
  else if (act === 'rb') { const a = getAns(e); a[+b.dataset.r] = +b.dataset.c; save(); rerenderEx(id); }
  else if (act === 'check') { const g = grade(e); const old = S.res[id]; S.res[id] = { score: g.score, max: maxOf(e), best: Math.max(g.score, old ? old.best : 0), tries: (old ? old.tries : 0) + 1, items: g.items, fresh: true }; save(); rerenderEx(id);
    const el = document.getElementById('ex-' + id); if (el) el.querySelector('.res')?.scrollIntoView({ block: 'nearest' }); }
  else if (act === 'reset') { delete S.ans[id]; if (S.res[id]) S.res[id].fresh = false; save(); rerenderEx(id); }
  else if (act === 'pdf') makePdf();
  else if (act === 'wipe') { if (b.dataset.sure) { S = { ans: {}, res: {}, vis: {}, who: { naam: '', klas: '' } }; save(); location.hash = '#start'; route(); } else { b.dataset.sure = '1'; b.textContent = 'Klik nogmaals om alles te wissen'; } }
});
document.addEventListener('change', ev => {
  const t = ev.target; const act = t.dataset.act; if (!act) return; const id = t.dataset.ex, e = EX[id];
  if (act === 'mt' || act === 'gp') { getAns(e)[+t.dataset.i] = t.value; touched(id); rerenderEx(id); }
  else if (act === 'ck') { const a = getAns(e); a.c = a.c || []; a.c[+t.dataset.i] = t.checked; save(); topUpdate(); }
  else if (act === 'pd' || act === 'pn') { const a = getAns(e); const i = +t.dataset.i; a[i] = a[i] || {}; a[i][act === 'pd' ? 'd' : 'n'] = t.value; save(); $('#side').innerHTML = sideHtml(current); topUpdate(); }
});
document.addEventListener('input', ev => {
  const t = ev.target; const act = t.dataset.act; if (!act) return;
  if (act === 'who') { S.who[t.dataset.k] = t.value; save(); }
  else if (act === 'cc') { getAns(EX[t.dataset.ex])[+t.dataset.i] = t.value; touched(t.dataset.ex); }
  else if (act === 'op') { const e = EX[t.dataset.ex]; const a = getAns(e); a.t = t.value; save(); const w = words(a.t); const wc = document.querySelector(`[data-wc="${e.id}"]`);
    if (wc) { wc.textContent = `Woorden: ${w}${e.min ? ` (doel: ${e.min}–${e.max})` : ''}`; wc.classList.toggle('okc', e.min ? (w >= e.min && (!e.max || w <= e.max)) : w > 0); }
    $('#side').innerHTML = sideHtml(current); topUpdate(); }
});
window.addEventListener('hashchange', route);

/* ---------- PDF ---------- */
const DEC = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
const pc = sec => /^[\x20-\x7E\xA0-\xFF]+$/.test(sec.code || sec.id) ? (sec.code || sec.id) : (sec.short || sec.id);
function P(s) { return String(s == null ? '' : s).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, m => DEC[m] || ' ').replace(/→/g, '->').replace(/↔/g, '<->').replace(/≥/g, '>=').replace(/≤/g, '<=').replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF–—‘’“”…€•]/g, '?').replace(/\s+/g, ' ').trim(); }
function itemRows(e) {
  const a = getAns(e); const g = SCORED[e.type] ? grade(e) : null; const st = i => g ? (g.items[i] ? 'juist' : 'fout') : '';
  switch (e.type) {
    case 'classify': { const n = e.groups ? e.groups.length : 1; return e.rows.map((r, ri) => { const sel = (a[ri] || []).map(c => e.cols[c]).join(', ') || '(niet ingevuld)'; const ok = g.items.slice(ri * n, ri * n + n).every(Boolean); return [P(r.t), P(sel), ok ? 'juist' : 'fout']; }); }
    case 'mc': return [[P(e.q || ''), P(a.map(i => e.opts[i]).join(' | ') || '(niet ingevuld)'), st(0)]];
    case 'match': return e.pairs.map((p, i) => [P(p[0]), P(a[i] || '(niet ingevuld)'), st(i)]);
    case 'gap': { const out = []; let i = -1; String(e.text).replace(/\{([^}]+)\}/g, (m, w, off) => { i++; const before = P(String(e.text).slice(Math.max(0, off - 70), off).replace(/\{([^}|]+)[^}]*\}/g, '…')); out.push(['(' + (i + 1) + ') …' + before.slice(-55), P(a[i] || '(niet ingevuld)'), st(i)]); return m; }); return out; }
    case 'order': return a.map((v, i) => [String(i + 1), P(e.items[v]), st(i)]);
    case 'calc': return e.fields.map((f, i) => [P(f.l), P(a[i] || '(niet ingevuld)'), st(i)]);
    case 'quiz': return e.qs.map((q, i) => [P((i + 1) + '. ' + q.q), P(a[i] !== undefined && a[i] !== null ? q.opts[a[i]] : '(niet ingevuld)'), st(i)]);
    case 'rubric': return e.rows.map((r, i) => [P(r.t), a[i] !== undefined && a[i] !== null ? P(e.cols[a[i]] + (r.d[a[i]] ? ': ' + r.d[a[i]] : '')) : '(niet ingevuld)', '']);
    case 'plan': return e.rows.map((r, i) => [P(r), P((a[i] && a[i].d) || '-'), P((a[i] && a[i].n) || '')]);
  } return [];
}
async function makePdf() {
  const msg = $('#pdfmsg'); const say = t => { if (msg) msg.textContent = t; };
  if (!S.who.naam.trim() || !S.who.klas.trim()) { say('Vul eerst je naam en klas in.'); return; }
  if (!window.jspdf || !window.jspdf.jsPDF) { say('De PDF-module kon niet laden. Herlaad de pagina en probeer opnieuw.'); return; }
  say('PDF wordt gemaakt…');
  try {
    const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const acc = A.pdfColor || [24, 46, 131]; const W = 210, M = 14;
    doc.setFillColor(24, 46, 131); doc.rect(0, 0, W, 30, 'F');
    try { doc.addImage(window.OVUR_LOGO, 'PNG', M, 8, 50, 13.85); } catch (e) {}
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text(P(`Fase ${A.id} - ${A.name}`), W - M, 15, { align: 'right' });
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.text('Onderzoekscompetentie - 3de graad', W - M, 21, { align: 'right' });
    const today = new Date(); const ds = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
    const p = progress(); const rows = scoreRows(); let best = 0, mx = 0; rows.forEach(({ e, r }) => { mx += maxOf(e); if (r) best += r.best; });
    doc.setTextColor(18, 23, 53); doc.setFontSize(11);
    doc.text(P(`Naam: ${S.who.naam}`), M, 40); doc.text(P(`Klas: ${S.who.klas}`), M + 80, 40); doc.text(`Datum: ${ds}`, W - M, 40, { align: 'right' });
    doc.text(`Voortgang: ${p.p}% (${p.d}/${p.t} opdrachten)`, M, 47); doc.text(`Totaal beste scores: ${best}/${mx}${mx ? ' (' + Math.round(100 * best / mx) + '%)' : ''}`, W - M, 47, { align: 'right' });
    const ex = rows.find(x => x.e.type === 'quiz'); if (ex && ex.r) { doc.text(`Exit ticket: beste score ${ex.r.best}/${ex.r.max} - ${ex.r.best >= ex.e.pass ? 'kern begrepen' : 'kern nog niet begrepen'}`, M, 54); }
    const th = { fillColor: acc, textColor: 255, fontStyle: 'bold' };
    doc.autoTable({ startY: 60, head: [['Onderdeel', 'Oefening', 'Laatste', 'Beste', 'Pogingen']], body: rows.map(({ sec, e, r }) => [P(pc(sec)), (e.type === 'quiz' ? 'Exit ticket' : 'Oefening ' + e.n) + ' - ' + TYPENAME[e.type], r ? r.score + '/' + r.max : '-', r ? r.best + '/' + r.max : '-', r ? String(r.tries) : '0']), headStyles: th, styles: { fontSize: 9, cellPadding: 1.8 }, columnStyles: { 2: { halign: 'right' }, 3: { halign: 'right' }, 4: { halign: 'right' } }, margin: { left: M, right: M } });
    let y = doc.lastAutoTable.finalY + 10;
    const need = h => { if (y + h > 282) { doc.addPage(); y = 18; } };
    A.sections.forEach(sec => {
      const list = ORDER.filter(e => e.sec === sec); if (!list.length) return;
      need(20); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(acc[0], acc[1], acc[2]); doc.text(P(/^[\x20-\x7E\xA0-\xFF]+$/.test(sec.code || sec.id) ? `${sec.code || sec.id} ${sec.title}` : sec.title), M, y); y += 7;
      list.forEach(e => {
        const r = S.res[e.id]; need(18);
        doc.setFont('helvetica', 'bold'); doc.setFontSize(10.5); doc.setTextColor(18, 23, 53);
        const head = `${e.type === 'quiz' ? 'Exit ticket' : 'Oefening ' + e.n} - ${TYPENAME[e.type]}${SCORED[e.type] ? (r ? `  (beste ${r.best}/${r.max}, ${r.tries} poging${r.tries === 1 ? '' : 'en'})` : '  (niet gecontroleerd)') : ''}`;
        doc.text(P(head), M, y); y += 5;
        if (e.q && e.type !== 'mc') { doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); const lines = doc.splitTextToSize(P(e.q), W - 2 * M); need(lines.length * 4.2); doc.text(lines, M, y); y += lines.length * 4.2 + 1; }
        if (e.type === 'open') { const a = getAns(e); doc.setFont('helvetica', 'normal'); doc.setFontSize(10); const lines = doc.splitTextToSize(P(a.t) || '(niet ingevuld)', W - 2 * M);
          for (const ln of lines) { need(5); doc.text(ln, M, y); y += 4.6; }
          doc.setFontSize(8.5); doc.setTextColor(90, 98, 130); need(5); doc.text(`Aantal woorden: ${words(a.t)}${e.min ? ` (doel ${e.min}-${e.max})` : ''}`, M, y); y += 5; doc.setTextColor(18, 23, 53);
          if (e.checks) { doc.autoTable({ startY: y, body: e.checks.map((c, i) => [a.c && a.c[i] ? 'ja' : 'nee', P(c)]), styles: { fontSize: 8.5, cellPadding: 1.4 }, columnStyles: { 0: { cellWidth: 14 } }, margin: { left: M, right: M } }); y = doc.lastAutoTable.finalY + 4; }
          y += 3; return; }
        const head2 = e.type === 'rubric' ? [['Criterium', 'Gekozen niveau', '']] : e.type === 'plan' ? [['Mijlpaal', 'Datum', 'Notitie']] : e.type === 'order' ? [['Positie', 'Jouw volgorde', 'Resultaat']] : [['Vraag / item', 'Jouw antwoord', 'Resultaat']];
        doc.autoTable({ startY: y, head: head2, body: itemRows(e), headStyles: { fillColor: [232, 235, 245], textColor: [18, 23, 53], fontStyle: 'bold' }, styles: { fontSize: 8.5, cellPadding: 1.5, valign: 'top' }, columnStyles: { 0: { cellWidth: e.type === 'order' ? 16 : 85 }, 2: { cellWidth: e.type === 'plan' ? 50 : 18 } },
          didParseCell: d => { if (d.section === 'body' && d.column.index === 2) { if (d.cell.raw === 'juist') d.cell.styles.textColor = [29, 122, 75]; if (d.cell.raw === 'fout') d.cell.styles.textColor = [180, 35, 24]; } }, margin: { left: M, right: M } });
        y = doc.lastAutoTable.finalY + 6;
      });
      y += 2;
    });
    const n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFontSize(8); doc.setTextColor(110, 118, 150); doc.text(P(`${S.who.naam} - ${S.who.klas} - Fase ${A.id} ${A.name}`), M, 292); doc.text(`p. ${i}/${n}`, W - M, 292, { align: 'right' }); }
    const blob = doc.output('blob'); const fname = P(`OVUR-${A.id}_${S.who.naam}_${S.who.klas}`).replace(/[^A-Za-z0-9À-ÿ_-]+/g, '-') + '.pdf';
    await download(blob, fname, say);
  } catch (err) { say('Er ging iets mis bij het maken van de PDF: ' + err.message); }
}
async function download(blob, name, say) {
  if (window.claude && typeof window.claude.use === 'function') {
    try { const d = await window.claude.use('downloads'); if (d) { await d.save({ filename: name, data: blob }); say('Je PDF is klaar: ' + name); return; } }
    catch (err) { say('Downloaden lukte niet of werd geannuleerd.'); return; }
  }
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500); say('Je PDF is gedownload: ' + name);
}

/* ---------- start ---------- */
document.documentElement.dataset.phase = A.id;
const logo = document.getElementById('logo'); if (logo && window.OVUR_LOGO) logo.src = window.OVUR_LOGO;
route();
window.OVUR_DEBUG = { S, EX, grade };
}
