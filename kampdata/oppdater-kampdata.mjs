// Henter Schalkes Bundesliga-kamper fra football-data.org og lagrer dem i js/kampdata.js.
// Brukes til «neste kamp»-feltet og formkurven. Kjøres automatisk av GitHub (se README, del 3).
// Krever miljøvariabelen FOOTBALL_DATA_TOKEN (gratis nøkkel fra football-data.org).

import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const TOKEN = process.env.FOOTBALL_DATA_TOKEN;
if (!TOKEN) { console.error('Mangler FOOTBALL_DATA_TOKEN. Legg nøkkelen inn som «secret» på GitHub.'); process.exit(1); }

const FIL = new URL('../js/kampdata.js', import.meta.url);
const API = 'https://api.football-data.org/v4';
const LIGA = 'BL1';   // Bundesliga

const navn = t => (t?.shortName || t?.name || '?');
const erSchalke = t => t?.tla === 'S04' || /schalke/i.test(t?.name || '');

const r = await fetch(`${API}/competitions/${LIGA}/matches`, { headers: { 'X-Auth-Token': TOKEN } });
if (!r.ok) throw new Error(`${r.status} ${r.statusText} fra football-data.org`);
const alle = (await r.json()).matches || [];

const matches = alle
  .filter(m => erSchalke(m.homeTeam) || erSchalke(m.awayTeam))
  .map(m => ({
    utc: new Date(m.utcDate).toISOString().replace('.000Z', 'Z'),
    md: m.matchday ?? null,
    home: navn(m.homeTeam), away: navn(m.awayTeam),
    hg: m.score?.fullTime?.home ?? null, ag: m.score?.fullTime?.away ?? null,
    fin: m.status === 'FINISHED',
    h: erSchalke(m.homeTeam)
  }))
  .sort((a, b) => a.utc.localeCompare(b.utc));
if (!matches.length) throw new Error('Fant ingen Schalke-kamper i Bundesliga. Er laget i en annen liga denne sesongen?');

const ny = { source: 'football-data.org', matches };

// Hopp over hvis ingenting har endret seg (unngår unødvendige publiseringer)
function les() {
  if (!existsSync(FIL)) return null;
  const m = readFileSync(FIL, 'utf8').match(/window\.KAMPDATA\s*=\s*([\s\S]*?);\s*$/);
  try { return m ? JSON.parse(m[1]) : null; } catch { return null; }
}
const gammel = les();
if (gammel) { const { updated, ...rest } = gammel; if (JSON.stringify(rest) === JSON.stringify(ny)) { console.log('Ingen endringer.'); process.exit(0); } }

const topp = `/* ====================================================================
   KAMPDATA (neste kamp og form)
   Denne filen oppdateres automatisk av roboten på GitHub.
   Ikke rediger den for hånd. Se README.md, del 3.
   ==================================================================== */
`;
const ut = { updated: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'), ...ny };
writeFileSync(FIL, topp + 'window.KAMPDATA = ' + JSON.stringify(ut, null, 1) + ';\n');
console.log(`Oppdatert: ${matches.length} kamper.`);
