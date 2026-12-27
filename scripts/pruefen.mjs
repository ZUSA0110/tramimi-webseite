// Prüft die gebaute Seite vor dem Veröffentlichen (23.12.): jeder interne Link und jedes Bild
// muss es geben, jede Seite braucht Titel, Beschreibung und genau eine Hauptüberschrift.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const seiten = [];
const lauf = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? lauf(p) : p.endsWith('.html') && seiten.push(p); });
lauf(root);

const fehler = [];
for (const seite of seiten) {
  const html = readFileSync(seite, 'utf8');
  const name = seite.slice(root.length);
  if (/^\/google[0-9a-f]+\.html$/.test(name)) continue; // Bestätigungsdateien der Google Search Console
  if (!/<title>[^<]+<\/title>/.test(html)) fehler.push(`${name}: kein Titel`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) fehler.push(`${name}: keine Beschreibung`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fehler.push(`${name}: ${h1} Hauptüberschriften statt 1`);
  for (const [, ziel] of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (!ziel.startsWith(base) || ziel.startsWith('//')) continue;
    let pfad = join(root, ziel.slice(base.length - 1));
    if (ziel.endsWith('/')) pfad = join(pfad, 'index.html');
    if (!existsSync(pfad)) fehler.push(`${name}: Link oder Bild fehlt: ${ziel}`);
  }
}
// 27.12.: Bilder mit festen Maßen waren am Handy mehr als dreimal so hoch wie gedacht
const css = [...seiten.map((x) => readFileSync(x, 'utf8')), ...readdirSync(join(root, '_astro')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(root, '_astro', f), 'utf8'))].join('\n');
if (!/[};]img\{[^}]*height:auto/.test(css)) fehler.push('global.css: Bei img fehlt „height: auto“, Bilder werden am Handy in die Länge gezogen');
if (fehler.length) {
  console.error(`Prüfung fehlgeschlagen (${fehler.length}):\n` + [...new Set(fehler)].join('\n'));
  process.exit(1);
}
console.log(`Prüfung bestanden: ${seiten.length} Seiten, alle Links und Bilder da.`);
