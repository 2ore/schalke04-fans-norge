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

/* ---- Neste treff (lite felt) ---- */
let timer = null;
function calUrl(e){
  const s = new Date(e.date), en = new Date(s.getTime() + (e.hours||2)*3600e3);
  const f = d => d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent(e.title + ' – Schalke 04 Fans Norge')
    + '&dates=' + f(s) + '/' + f(en)
    + '&details=' + encodeURIComponent(e.desc || '')
    + '&location=' + encodeURIComponent(e.place || '');
}
const countHtml = diff => {
  const d = Math.floor(diff/864e5), h = Math.floor(diff%864e5/36e5), mi = Math.floor(diff%36e5/6e4);
  return (d ? `<b>${d}</b> d ` : '') + (d || h ? `<b>${h}</b> t ` : '') + `<b>${mi}</b> min`;
};
function renderEvents(){
  clearInterval(timer);
  const root = document.getElementById('events');
  const now = Date.now(), dur = e => (e.hours||2)*3600e3;
  const up = EVENTS.map(e => Object.assign({}, e, {t:new Date(e.date)}))
    .filter(e => !isNaN(e.t) && e.t.getTime() + dur(e) > now)      // et treff vises til det er over
    .sort((a,b) => a.t - b.t);

  if(!up.length){
    root.innerHTML = `<article class="treff-card empty" aria-label="Neste treff"><div class="tc-body">
      <div class="tc-top"><span class="tc-label">Neste treff</span></div>
      <h3 class="tc-title">Ingen treff planlagt</h3>
      <p class="tc-meta">Meld deg inn, så får du beskjed når neste treff er klart.</p></div></article>`;
    return;
  }
  const [n, ...rest] = up, later = rest.slice(0, 3), t = n.t.getTime(), live = t <= now;
  const time = fmt(n.t, {hour:'2-digit', minute:'2-digit', hour12:false});
  root.innerHTML = `
    <article class="treff-card${later.length ? '' : ' no-later'}" aria-label="Neste treff">
      <div class="tc-date" aria-hidden="true">
        <span class="tc-wd">${esc(fmt(n.t,{weekday:'long'}))}</span>
        <span class="tc-day">${esc(dayNum(n.t))}</span>
        <span class="tc-mon">${esc(fmt(n.t,{month:'long'}))}</span>
      </div>
      <div class="tc-body">
        <div class="tc-top"><span class="tc-label">Neste treff</span>${live ? '<span class="tc-live">Pågår nå</span>' : '<span class="tc-count" id="t-count" aria-hidden="true"></span>'}</div>
        <h3 class="tc-title">${esc(n.title)}</h3>
        <p class="tc-meta">kl. ${esc(time)}${n.place ? ' · ' + esc(n.place) : ''}<a class="tc-cal" href="${calUrl(n)}" target="_blank" rel="noopener">Legg i kalenderen</a></p>
        ${n.desc ? `<p class="tc-desc">${esc(n.desc)}</p>` : ''}
      </div>
      ${later.length ? `<ul class="tc-later" aria-label="Flere treff">${later.map(e => `
        <li><span class="when">${esc(dayNum(e.t))}. ${esc(fmt(e.t,{month:'short'}).replace('.',''))}</span>
        <span class="what"><b>${esc(e.title)}</b><span>kl. ${esc(fmt(e.t,{hour:'2-digit',minute:'2-digit',hour12:false}))}${e.place ? ' · ' + esc(e.place) : ''}</span></span></li>`).join('')}</ul>` : ''}
    </article>`;

  const tick = () => {
    const nowT = Date.now();
    if(nowT >= t + dur(n) || (live ? false : nowT >= t)) { renderEvents(); return; }   // bytter til «pågår» eller neste treff
    const c = document.getElementById('t-count'); if(c) c.innerHTML = countHtml(t - nowT);
  };
  tick();
  timer = setInterval(tick, 30000);
}
renderEvents();

/* ---- Medlemsskjema ----
   Sender innmeldingen til Google-regnearket (CONFIG.formUrl).
   Er formUrl tom, åpnes e-postprogrammet i stedet (reserveløsning). */
(function(){
  const form = document.getElementById('join'), err = document.getElementById('err'),
        sent = document.getElementById('sent'), btn = document.getElementById('send');

  const showError = html => { err.innerHTML = html; err.style.display = 'block'; };
  const mailFallback = `Noe gikk galt. Prøv igjen, eller send navn, e-post og bosted til <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>.`;

  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const f = form;
    const data = {
      name:  f.name.value.trim(),
      email: f.email.value.trim(),
      phone: f.phone.value.trim(),
      city:  f.city.value.trim(),
      consent: document.getElementById('f-ok').checked ? 'ja' : '',
      website: f.website.value            // skjult felt: skal alltid være tomt
    };
    const problems = [];
    if(!data.name) problems.push('navn');
    if(!/^\S+@\S+\.\S+$/.test(data.email)) problems.push('en gyldig e-postadresse');
    if(!data.city) problems.push('bosted');
    if(!data.consent) problems.push('samtykke til at vi lagrer opplysningene');
    if(problems.length){ showError('Du mangler: ' + esc(problems.join(', ')) + '.'); return; }
    err.style.display = 'none';

    /* Reserveløsning uten regneark */
    if(!CONFIG.formUrl){
      const body = ['Hei!','','Jeg vil gjerne bli medlem.','','Navn: ' + data.name,'E-post: ' + data.email,
        'Mobil: ' + (data.phone || '–'),'Bosted: ' + data.city,'','Glück auf!'].join('\n');
      sent.innerHTML = `<p><strong>E-postprogrammet ditt åpnes med søknaden ferdig utfylt.</strong> Trykk send der, så tar vi kontakt.</p>
        <p>Åpnet ingenting? Send navn, e-post og bosted til <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>.</p>`;
      sent.classList.add('show');
      window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Medlemskap i Schalke 04 Fans Norge') + '&body=' + encodeURIComponent(body);
      return;
    }

    /* Send til regnearket */
    btn.disabled = true; btn.textContent = 'Sender …';
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 20000);
    try{
      await fetch(CONFIG.formUrl, { method:'POST', mode:'no-cors', body:new URLSearchParams(data), signal:ctrl.signal });
      clearTimeout(timer);
      const first = data.name.split(/\s+/)[0];
      sent.innerHTML = '<h4></h4><p>Innmeldingen din er mottatt. Vi tar kontakt på e-post med betalingsinformasjon og info om neste treff.</p>';
      sent.querySelector('h4').textContent = 'Takk, ' + first + '!';
      sent.classList.add('show');
      form.style.display = 'none';
      sent.setAttribute('tabindex','-1'); sent.focus();
    }catch(e){
      clearTimeout(timer);
      showError(mailFallback);
      btn.disabled = false; btn.textContent = 'Send medlemsforespørsel';
    }
  });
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
