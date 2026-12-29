/* Schalke 04 Fans Norge – logikk (nedtelling, skjema, grubelykt).
   Innhold som e-post, pris og treff endres i js/config.js, ikke her. */

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = (d, o) => new Intl.DateTimeFormat('nb-NO', Object.assign({timeZone:'Europe/Oslo'}, o)).format(d);
const dayNum = d => fmt(d, {day:'numeric'}).replace('.', '');
const pad = n => String(n).padStart(2,'0');

/* ---- Config i DOM ---- */
document.getElementById('price').textContent = CONFIG.price;
const fl = document.getElementById('foot-links');
fl.innerHTML = `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>` +
  (CONFIG.links.facebook ? `<a href="${esc(CONFIG.links.facebook)}" target="_blank" rel="noopener">Facebook</a>` : '') +
  (CONFIG.links.instagram ? `<a href="${esc(CONFIG.links.instagram)}" target="_blank" rel="noopener">Instagram</a>` : '');

/* ---- Neste treff (lite felt) ----
   Dato kan skrives som "TBA" (vises som «TBA» uten nedtelling).
   Bare dato ("2027-02-18") gir «Tid: TBA». Tomt sted ("") gir «Sted: TBA». */
let timer = null;
const osloDay = d => new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Oslo'}).format(d);     // "2027-02-18"
const dayMs = iso => { const [y, mo, d] = iso.split('-').map(Number); return Date.UTC(y, mo - 1, d); };
const prep = e => {
  const tba = !e.date || /^\s*tba\s*$/i.test(e.date), dateOnly = tba || !/T/.test(e.date);
  return Object.assign({}, e, {tba, dateOnly, t: tba ? new Date(8.64e15) : new Date(dateOnly ? e.date + 'T12:00:00Z' : e.date)});   // ukjent dato sorteres sist
};
const dur = e => (e.hours || 2) * 3600e3;
const timePart  = e => e.dateOnly ? 'Tid: TBA' : 'kl. ' + fmt(e.t, {hour:'2-digit', minute:'2-digit', hour12:false});
const placePart = e => e.place ? esc(e.place) : 'Sted: TBA';

function calUrl(e){
  const f = d => d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const dates = f(e.t) + '/' + f(new Date(e.t.getTime() + dur(e)));
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent(e.title + ' – Schalke 04 Fans Norge')
    + '&dates=' + dates
    + '&details=' + encodeURIComponent(e.desc || '')
    + '&location=' + encodeURIComponent(e.place || '');
}
const countHtml = diff => {
  const d = Math.floor(diff/864e5), h = Math.floor(diff%864e5/36e5), mi = Math.floor(diff%36e5/6e4);
  return (d ? `<b>${d}</b> d ` : '') + (d || h ? `<b>${h}</b> t ` : '') + `<b>${mi}</b> min`;
};
const daysHtml = n => n <= 0 ? '<b>I dag</b>' : n === 1 ? '<b>I morgen</b>' : `<b>${n}</b> dager`;

function renderEvents(){
  clearInterval(timer);
  const root = document.getElementById('events');
  const now = Date.now(), today = osloDay(new Date(now));
  const up = EVENTS.map(prep).filter(e => !isNaN(e.t))
    .filter(e => e.tba || (e.dateOnly ? e.date >= today : e.t.getTime() + dur(e) > now))      // et treff vises til det er over
    .sort((a, b) => a.t - b.t);

  if(!up.length){
    root.innerHTML = `<article class="treff-card empty" aria-label="Neste treff"><div class="tc-body">
      <div class="tc-top"><span class="tc-label">Neste treff</span></div>
      <h3 class="tc-title">Ingen treff planlagt</h3>
      <p class="tc-meta">Meld deg inn, så får du beskjed når neste treff er klart.</p></div></article>`;
    return;
  }
  const [n, ...rest] = up, later = rest.slice(0, 3), t = n.t.getTime();
  const live = !n.dateOnly && t <= now;
  root.innerHTML = `
    <article class="treff-card${later.length ? '' : ' no-later'}" aria-label="Neste treff">
      <div class="tc-date" aria-hidden="true">${n.tba
        ? '<span class="tc-wd">Dato</span><span class="tc-day">TBA</span><span class="tc-mon">&nbsp;</span>'
        : `<span class="tc-wd">${esc(fmt(n.t,{weekday:'long'}))}</span>
        <span class="tc-day">${esc(dayNum(n.t))}</span>
        <span class="tc-mon">${esc(fmt(n.t,{month:'long'}))}</span>`}
      </div>
      <div class="tc-body">
        <div class="tc-top"><span class="tc-label">Neste treff</span>${n.tba ? '' : live ? '<span class="tc-live">Pågår nå</span>' : '<span class="tc-count" id="t-count" aria-hidden="true"></span>'}</div>
        <h3 class="tc-title">${esc(n.title)}</h3>
        <p class="tc-meta">${esc(timePart(n))} · ${placePart(n)}${n.dateOnly ? '' : `<a class="tc-cal" href="${calUrl(n)}" target="_blank" rel="noopener">Legg i kalenderen</a>`}</p>
        ${n.desc ? `<p class="tc-desc">${esc(n.desc)}</p>` : ''}
      </div>
      ${later.length ? `<ul class="tc-later" aria-label="Flere treff">${later.map(e => `
        <li><span class="when">${e.tba ? 'TBA' : esc(dayNum(e.t)) + '. ' + esc(fmt(e.t,{month:'short'}).replace('.',''))}</span>
        <span class="what"><b>${esc(e.title)}</b><span>${esc(timePart(e))} · ${placePart(e)}</span></span></li>`).join('')}</ul>` : ''}
    </article>`;

  if(n.tba) return;                                                                  // ukjent dato: ingenting å telle ned
  const tick = () => {
    const nowT = Date.now(), c = document.getElementById('t-count');
    if(n.dateOnly){
      const days = Math.round((dayMs(n.date) - dayMs(osloDay(new Date(nowT)))) / 864e5);
      if(days < 0){ renderEvents(); return; }
      if(c) c.innerHTML = daysHtml(days);
      return;
    }
    if(nowT >= t + dur(n) || (!live && nowT >= t)){ renderEvents(); return; }       // bytter til «pågår» eller neste treff
    if(c) c.innerHTML = countHtml(t - nowT);
  };
  tick();
  timer = setInterval(tick, 30000);
}
renderEvents();

/* ---- Kontonummer for kontingent ---- */
(function(){
  const pay = document.getElementById('pay');
  if(!CONFIG.account) return;
  pay.innerHTML = `Betales til kontonummer <strong>${esc(CONFIG.account)}</strong><button type="button" class="copy" id="copy">Kopier</button><small>Merk innbetalingen med navnet ditt.</small>`;
  pay.hidden = false;
  const btn = document.getElementById('copy');
  btn.addEventListener('click', async () => {
    try{ await navigator.clipboard.writeText(String(CONFIG.account)); }
    catch(e){ const r = document.createRange(); r.selectNodeContents(pay.querySelector('strong')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    btn.textContent = 'Kopiert'; setTimeout(() => btn.textContent = 'Kopier', 2000);
  });
})();

/* ---- Innmeldingsskjema (Google Skjema) ---- */
(function(){
  const fr = document.getElementById('signup'), alt = document.getElementById('form-alt');
  try{
    if(!CONFIG.signupForm) throw new Error('mangler');
    const open = new URL(CONFIG.signupForm);                          // lenken som åpner skjemaet i eget vindu
    const embed = new URL(open.href); embed.searchParams.set('embedded', 'true');
    fr.style.setProperty('--fh', (CONFIG.signupFormHeight || 1100) + 'px');
    fr.src = embed.href; fr.hidden = false;
    alt.innerHTML = `Fungerer ikke skjemaet? <a href="${esc(open.href)}" target="_blank" rel="noopener">Åpne det i eget vindu</a>.`;
  }catch(e){
    alt.innerHTML = `Innmeldingsskjemaet er ikke klart ennå. Send en e-post til <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>.`;
  }
})();

/* ---- Grubelykta i hero ---- */
(function(){
  const hero = document.querySelector('.hero'), lamp = document.querySelector('.lamp');
  lamp.querySelector('.lit').innerHTML = lamp.querySelector('.dim').innerHTML; // lys kopi av overskriften
  let moved = false, raf = 0;
  const place = (cx, cy) => {
    const lr = lamp.getBoundingClientRect(), hr = hero.getBoundingClientRect();
    lamp.style.setProperty('--lx', (cx - lr.left) + 'px');
    lamp.style.setProperty('--ly', (cy - lr.top) + 'px');
    hero.style.setProperty('--gx', (cx - hr.left) + 'px');
    hero.style.setProperty('--gy', (cy - hr.top) + 'px');
  };
  const rest = () => { const r = lamp.getBoundingClientRect(); return [r.left + r.width*0.32, r.top + r.height*0.5]; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(reduce){ place(...rest()); }
  else {
    const t0 = performance.now(), dur = 1700;
    const [tx, ty] = rest();
    const startX = lamp.getBoundingClientRect().left - 260;
    const step = now => {
      if(moved) return;
      const p = Math.min(1, (now - t0)/dur), e = 1 - Math.pow(1 - p, 3);
      place(startX + (tx - startX)*e, ty);
      if(p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  hero.addEventListener('pointermove', e => { moved = true; cancelAnimationFrame(raf); place(e.clientX, e.clientY); });
  addEventListener('resize', () => { if(!moved) place(...rest()); });
})();
