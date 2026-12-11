/* Schalke 04 Fans Norge – lite «neste kamp»-felt med nedtelling og form.
   Leser js/kampdata.js (oppdateres av roboten, se README del 3).
   Du trenger ikke endre noe her. */
(function () {
  'use strict';
  const D = window.KAMPDATA;
  const sec = document.getElementById('kamper'), box = document.getElementById('nextmatch');
  if (!sec || !box || !D || !Array.isArray(D.matches)) return;   // ingen data: feltet forblir skjult

  const TZ = 'Europe/Oslo';
  const f = (d, o) => new Intl.DateTimeFormat('nb-NO', Object.assign({ timeZone: TZ }, o)).format(d);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const clock = d => f(d, { hour: '2-digit', minute: '2-digit', hour12: false });
  const longDate = d => cap(f(d, { weekday: 'long' })) + ' ' + f(d, { day: 'numeric' }).replace('.', '') + '. ' + f(d, { month: 'long' });

  const GAME_MS = 2.5 * 3600e3;                        // en kamp regnes som «pågår» i 2,5 time etter avspark
  const M = D.matches.map(m => Object.assign({}, m, { t: new Date(m.utc).getTime() }))
                     .filter(m => !isNaN(m.t)).sort((a, b) => a.t - b.t);
  const opp = m => (m.h ? m.away : m.home);
  const played = m => m.fin && m.hg != null && m.ag != null;
  const result = m => { const a = m.h ? m.hg : m.ag, b = m.h ? m.ag : m.hg; return a > b ? 's' : a < b ? 't' : 'u'; };
  const WORD = { s: 'Seier', u: 'Uavgjort', t: 'Tap' };
  const pill = m => { const r = result(m), txt = `${WORD[r]} mot ${esc(opp(m))}`;
    return `<span class="pill ${r}" role="img" aria-label="${txt}" title="${txt}">${r.toUpperCase()}</span>`; };

  function formHtml() {
    const last = M.filter(played).slice(-5);
    return last.length ? `<div class="nm-form"><span>Form</span><span class="pills">${last.map(pill).join('')}</span></div>` : '';
  }
  function tick(n) {
    const d = document.getElementById('k-d'); if (!d) return;
    const diff = Math.max(0, n.t - Date.now());
    d.textContent = Math.floor(diff / 864e5);
    document.getElementById('k-h').textContent = Math.floor(diff % 864e5 / 36e5);
    document.getElementById('k-m').textContent = Math.floor(diff % 36e5 / 6e4);
  }
  function refresh() {
    const now = Date.now();
    const n = M.find(m => !m.fin && m.t + GAME_MS > now);
    sec.hidden = !n;                                    // ingen kommende kamp: skjul feltet
    if (!n) return;
    const d = new Date(n.t), live = n.t <= now;
    box.innerHTML = `<div class="nm-main">
        <div class="nm-top"><span class="nm-label">Neste kamp</span><span>Bundesliga${n.md ? ' · runde ' + esc(n.md) : ''}</span></div>
        <p class="nm-teams">${esc(n.home)} – ${esc(n.away)}</p>
        <p class="nm-when">${esc(longDate(d))} · kl. ${esc(clock(d))}<span class="nm-tag">${n.h ? 'Hjemme' : 'Borte'}</span>${/dortmund/i.test(opp(n)) ? '<span class="nm-tag">Revierderby</span>' : ''}</p>
      </div>
      <div class="nm-side">
        ${live ? '<p class="nm-live">Kampen er i gang</p>'
               : '<div class="nm-count" aria-hidden="true"><span><b id="k-d">0</b>d</span><span><b id="k-h">0</b>t</span><span><b id="k-m">0</b>min</span></div>'}
        ${formHtml()}
      </div>`;
    tick(n);
  }
  refresh();
  setInterval(refresh, 30000);
})();
